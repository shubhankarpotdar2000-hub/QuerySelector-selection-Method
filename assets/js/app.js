var cl = console.log;

const list = Array.from(document.getElementsByTagName('li'));
cl(list, typeof list);

/* list.forEach((ele)=>{
	var result = ele.innerText;
	cl(result);
	ele.innerText = `welcome in the beutiful world of ${result}`;
}); */

for (let i = 0; i < list.length; i++){
	let re = list[i].innerText;
	cl(re);
}

// single selection method;
// document.queryselector('p');
// it returns document object;

//const skillset = document.querySelector('.list-group');
//cl(skillset, typeof skillset);


//skillset.style.border = '2px solid blue';

 /*const jsinfo = [...document.getElementsByClassName('js-info')];
//const jsinfo = document.querySelector('.js-info');
cl(jsinfo, typeof jsinfo);

jsinfo.style.fontSize = '40px';


jsinfo.style.fontSize = '50px';
*/


/*
const skillList = document.querySelector('.list-group-item:nth-child(3)');
cl(skillList, typeof skillList);

skillList.style.backgroundColor = 'red';
skillList.style.color = '#fff';

const skill = document.querySelector('.skillset02 li:nth-child(3)');
cl(skill, typeof skill);

skill.classList.add('bg-success');

//skill.ClassList.add('bg-success');

*/

// document.querySelectorAl('ul');

// it retirns nodelist
// nodelist >> it is array like object 

/*const allLi = document.querySelectorAll('li');
cl(allLi, typeof allLi);

allLi.forEach((ele) =>{
	let result = ele.innerText;
	cl(result);
	ele.innerText = `i love ${result}`;
}); */

//const skillset = [...(document.querySelectorAll('#skillset02 > li'))];
const skillset = [...(document.querySelectorAll('#skillset02 li:nth-child(odd)'))];
const skillsetEven = [...(document.querySelectorAll('#skillset02 li:nth-child(even)'))];
cl(skillset, typeof skillset);

skillset.forEach(d => d.style.backgroundColor = 'red');

skillsetEven.forEach(d => d.style.backgroundColor = 'yellow');