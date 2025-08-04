//your JS code here. If required.
const bands = ['The Plot in You', 'The Devil Wears Prada', 'Pierce the Veil', 'Norma Jean', 'The Bled', 'Say Anything', 'The Midway State', 'We Came as Romans', 'Counterparts', 'Oh, Sleeper', 'A Skylit Drive', 'Anywhere But Here', 'An Old Dog'];
for (let element in bands) {
	for (let i = 0; i < bands.length - 1; i++)
		for (let j = i + 1; j < bands.length; j++) {
			let e1 = bands[i].toLowerCase().split(' ');
			if (e1[0] == 'a' || e1[0] == 'an' || e1[0] == 'the')
				e1.shift();
			e1 = e1.join(' ');
			let e2 = bands[j].toLowerCase().split(' ');
			if (e2[0] == 'a' || e2[0] == 'an' || e2[0] == 'the')
				e2.shift();
			e2 = e2.join(' ');
			if (e1 > e2)
				[bands[i], bands[j]] = [bands[j], bands[i]]
		}
}
// console.log(bands);
document.write("<ul id='bands' >");
for (let element of bands)
	document.write(`<li> ${element} </li>`);
document.write("</ul>");		
