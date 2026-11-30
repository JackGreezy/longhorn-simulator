"""Find City historic survey photo pages by address for the West Campus audit."""

import argparse
from collections import Counter, defaultdict
import csv
from pathlib import Path
import re
import subprocess


FORM_URLS = (
    "https://austin.widen.net/view/pdf/4eqq2o6nmh/Appendix-C_Survey-Forms-1-page_FINAL_Part-1.pdf",
    "https://austin.widen.net/view/pdf/sxrczdj6gr/Appendix-C_Survey-Forms-1-page_FINAL_Part-2.pdf",
)


def address_key(address):
    return re.sub(r"(?<=\d)(ST|ND|RD|TH)\b", "", " ".join(address.upper().split()))


def form_index(pdfs):
    forms = defaultdict(list)
    for pdf, url in zip(pdfs, FORM_URLS):
        pages = subprocess.check_output(["pdftotext", "-layout", str(pdf), "-"], text=True)
        found = 0
        for page_num, page in enumerate(pages.split("\f"), start=1):
            header = re.search(r"^HHM ID No\. (\d+)[ \t]+([^\n]+)", page, re.MULTILINE)
            if not header:
                continue
            survey_id, address = header.groups()
            found += 1
            forms[address_key(address)].append((survey_id, address.strip(), page_num, url))
        if not found:
            raise ValueError(f"No address-indexed survey forms found in {pdf}")
    return forms


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("audit", type=Path)
    parser.add_argument("part1", type=Path)
    parser.add_argument("part2", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    forms = form_index((args.part1, args.part2))
    with args.audit.open(newline="") as source:
        audit = list(csv.DictReader(source))

    matches = []
    for record in audit:
        for address in record["city_street_address"].split(" | "):
            for form in forms.get(address_key(address), ()):
                matches.append((record, address, form))

    matched_footprints = Counter(record["city_footprint_id"] for record, _, _ in matches)
    reused_forms = Counter(form[0] for _, _, form in matches)
    with args.output.open("w", newline="") as destination:
        writer = csv.writer(destination, lineterminator="\n")
        writer.writerow(("city_footprint_id", "city_address", "survey_address", "survey_id",
                         "pdf_page", "photo_form", "forms_at_footprint", "footprints_for_form"))
        for record, address, (survey_id, survey_address, page, url) in matches:
            footprint = record["city_footprint_id"]
            writer.writerow((footprint, address, survey_address, survey_id, page,
                             f"{url}#page={page}", matched_footprints[footprint],
                             reused_forms[survey_id]))
    pending = {record["city_footprint_id"] for record, _, _ in matches
               if record["exterior_evidence"] == "unreviewed"}
    print(f"{len(matched_footprints)} footprints linked to survey forms, {len(pending)} unreviewed")


if __name__ == "__main__":
    main()
