import { getAnswer } from './client.mjs';

const transcript = "Explain time complexity of binary search.";
const context = "function bs(a,x){let l=0,r=a.length-1;while(l<=r){const m=(l+r>>1); if(a[m]===x) return m; if(a[m]<x) l=m+1; else r=m-1;}return -1;}";

const ans = await getAnswer(transcript, context);
console.log('Answer:', ans);
