/* spots where the 2017 ground scan left lumps: relax them to an even grade */
const relax=(x0,x1,z0,z1,n)=>{const i0=Math.max(1,(x0-X0)/HS|0),i1=Math.min(HX-2,(x1-X0)/HS|0),j0=Math.max(1,(z0-Z0)/HS|0),j1=Math.min(HZ-2,(z1-Z0)/HS|0);for(let k=0;k<n;k++)for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const q=j*HX+i;HT[q]=HT[q]*.2+(HT[q-1]+HT[q+1]+HT[q-HX]+HT[q+HX])*.2}};
relax(832,896,196,262,160);/* University Police Building */
