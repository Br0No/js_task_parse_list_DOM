var r,e=document.querySelector("ul");function n(r){return Number(r.dataset.salary.replace(/[^0-9.-]/g,""))}(r=Array.from(e.children)).sort(function(r,e){return n(e)-n(r)}),r.forEach(function(r){return e.appendChild(r)}),Array.from(e.children).map(function(r){return{name:r.innerText,position:r.dataset.position,salary:n(r),age:r.dataset.age}});
//# sourceMappingURL=index.3ad07d2d.js.map
