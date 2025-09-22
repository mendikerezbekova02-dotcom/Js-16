//https://dog.ceo/api/breeds/image/random - API

// fetch('https://dog.ceo/api/breeds/image/random')
// .then(res => res.json())
// .then(data => {
// 	console.log(data)

// })
// .catch(err => console.error('error', err)
// )

// async function getDogImage () {
// 	const res = await fetch('https://dog.ceo/api/breeds/image/random')
// 	const data = await res.json()
// 	console.log(data);

// }
// getDogImage()

// const img = document.querySelector('#dogImage')
// const btn = document.querySelector('#changeDog')
// const loading = document.querySelector('#loading')

// async function getDogImege () {
// 	try {
// 		loading.textContent = 'loading'
// 		img.src = ''
// const response = await fetch('https://dog.ceo/api/breeds/image/random')
// 	const data = await response.json()
// 	console.log(data)
// 	img.src = data.message
// 	} catch (error) {
// 		loading.textContent='Error loading'
// 		console.error('Error', error);

// 	} finally {
// 		setTimeout(())
// 	}

// }

// getDogImege ()

// btn.addEventListener('click', getDogImege)

// // https://dog.ceo/api/breeds/image/random API

// fetch('https://dog.ceo/api/breeds/image/random')
//   .then(res => res.json())
//   .then(data => {
//     console.log(data)
//   })
//   .catch(err => console.error('Ошибка', err))

// async function getDogImage() {
//   const res = await fetch('https://dog.ceo/api/breeds/image/random')
//   const data = await res.json()
//   console.log(data)
// }
// getDogImage()

//------------------------------------------------------------

// const img = document.querySelector('#dogImage')
// const btn = document.querySelector('#changeFact')
// const loader = document.querySelector('.loader')

// document.body.append(img, btn, loader)

// async function getCatImage() {
//   try {
//     loader.style.display = 'block'
//     img.style.display = 'none'

//     const response = await fetch('https://catfact.ninja/fact')
//     const data = await response.json()

//     img.src = data.message

//     img.onload = () => {
//       loader.style.display = 'none'
//       img.style.display = 'block'
//     }
//   } catch (error) {
//     loader.innerHTML = 'Ошибка загрузки'
//     console.error('Error', error)
//   }
// }

// getCatImage()
// btn.addEventListener('click', getCatImage)

//---------------------------------------------------------

const fact = document.querySelector('#dogImage')
const btn = document.querySelector('#changeFact')
const loader = document.querySelector('.loader')

document.body.append(fact, btn, loader)

async function getCatFact() {
	try {
		loader.style.display = 'block'
		fact.textContent = ''

		const res = await fetch('https://catfact.ninja/fact')
		const data = await res.json()

		fact.textContent = data.fact
		loader.style.display = 'none'
	} catch {
		loader.textContent = 'Ошибка загрузки'
	}
}

getCatFact()

btn.addEventListener('click', getCatFact)

const sun = document.querySelector('#sun')

const moon = document.querySelector('#moon')

const body = document.querySelector('body')

sun.onclick = function () {
	body.style.backgroundColor = 'yellow'
	body.style.color = 'black'
}

moon.onclick = function () {
	body.style.backgroundColor = 'black'
	body.style.color = 'white'
}

// console.log(sun.style);

// console.log(moon.style);
