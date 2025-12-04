import React, { useState } from 'react'

const MyComponent = () => {
    const [color, setColor] = useState("#000")

    const handleColorChange = () => {
        const randomHex = "#" + Math.floor(Math.random() * 16777215).toString(16);
        setColor(randomHex)
    }

    return (
        <div className='border-2 rounded-lg h-[22rem] w-60 flex flex-col justify-center items-center space-y-6 mx-auto'>
            <h2 className='text-center text-wrap text-xl font-mono font-extrabold mt-1'>Random Color Generator</h2>
            <div className='h-40 w-40 border rounded-md flex justify-center items-center'
                style={{ backgroundColor: color }}>
                <p>{color}</p>
            </div>

            <button
                className='border rounded-md p-1.5 cursor-pointer hover:bg-black hover:text-white  transform hover:scale-110 transition-all duration-200'
                onClick={handleColorChange}>Change Color</button>
        </div>
    )
}

export default MyComponent


// Math.random() gives a random decimal number between 0 and 1
// 16777215 is the highest possible decimal value for color hex codes.
// #000000  (0 in decimal) to #FFFFFF  (16777215 in decimal)
// Math.random() * 16777215 produces a random decimal number in that range
// Math.floor(...) removes decimals and gives a whole number
// .toString(16) converts the number into hexadecimal (base 16) format.