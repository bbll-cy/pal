import{readFileSync,readdirSync,writeFileSync,mkdirSync,existsSync}from"node:fs";
// Longest palindromic substring length per line — Manacher, O(n) per line.
// Reads /input/<id>.in, writes /output/<id>.out (MAKEFUN_*_DIR override);
// falls back to stdin/stdout for local runs.
const I=process.env.MAKEFUN_INPUT_DIR||"/input",O=process.env.MAKEFUN_OUTPUT_DIR||"/output";
let b:Buffer,out="";
const fs=existsSync(I)?readdirSync(I).sort():[];
if(fs.length){b=readFileSync(I+"/"+fs[0]);out=O+"/"+fs[0].replace(/\.in$/,".out");mkdirSync(O,{recursive:true});}
else b=readFileSync(0);
const lines:Buffer[]=[];let s=0;
for(let i=0;i<b.length;i++)if(b[i]===10){lines.push(b.subarray(s,i));s=i+1;}
if(s<b.length)lines.push(b.subarray(s));
function longest(s:Buffer):number{
  const n=s.length;if(!n)return 0;
  const d1=new Int32Array(n);let l=0,r=-1;
  for(let i=0;i<n;i++){let k=i>r?1:Math.min(d1[l+r-i],r-i+1);while(i-k>=0&&i+k<n&&s[i-k]===s[i+k])k++;d1[i]=k;if(i+k-1>r){l=i-k+1;r=i+k-1;}}
  const d2=new Int32Array(n);l=0;r=-1;
  for(let i=0;i<n;i++){let k=i>r?0:Math.min(d2[l+r-i+1],r-i+1);while(i-k-1>=0&&i+k<n&&s[i-k-1]===s[i+k])k++;d2[i]=k;if(i+k-1>r){l=i-k;r=i+k-1;}}
  let m=1;for(let i=0;i<n;i++){const a=2*d1[i]-1,c=2*d2[i];if(a>m)m=a;if(c>m)m=c;}
  return m;
}
const ans=lines.map(longest).join("\n")+"\n";
if(out)writeFileSync(out,ans);else process.stdout.write(ans);
