
var cl=console.log;

let div=document.getElementById('p1');
cl(div);
let spread=[...div.innerHTML];
let arr=[...spread];
cl(arr);
let spanarr=arr.map(ele=>{
	return `<span> ${ele}</span>`;
})

div.innerHTML=spanarr.join('');
cl(div);
/*let r1=[...div.innerHTML].map(ele=>`<span>${ele}</span>`).join(',');
cl(r1);*/




