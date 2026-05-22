import { useRef, useState } from 'react'
import { FaImage, FaPaperclip } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { FaLock } from 'react-icons/fa'

function ComposePost({ isLoggedIn }) {
  const [text, setText] = useState('')

  const imageRef = useRef(null)
const fileRef = useRef(null)

const [selectedImage, setSelectedImage] = useState(null)
const [selectedFile, setSelectedFile] = useState(null)

  
  const handleImageChange = (e) => {
  const file = e.target.files[0]

  if (file) {
    setSelectedImage(file)
  }
}

const handleFileChange = (e) => {
  const file = e.target.files[0]

  if (file) {
    setSelectedFile(file)
  }
}


const handleSubmit = (e) => {
  e.preventDefault()

  console.log({
    text,
    image: selectedImage,
    file: selectedFile,
  })

  setText('')
  setSelectedImage(null)
  setSelectedFile(null)

  if (imageRef.current) imageRef.current.value = ''
  if (fileRef.current) fileRef.current.value = ''
}


  return (
    <form
      onSubmit={handleSubmit}
      className='bg-card border border-border rounded-[28px] p-5 sm:p-6 shadow-sm mb-8'
    >
      <div className='flex gap-4'>
        <img
          src='https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop'
          alt='Your profile'
          className='w-11 h-11 rounded-full object-cover ring-2 ring-[#e6cda8] shrink-0'
        />
        <div className='flex-1 min-w-0'>
          <textarea
  value={text}
  onChange={(e) => setText(e.target.value)}
  rows={3}
  disabled={!isLoggedIn}
  placeholder={
    isLoggedIn
      ? 'Share an update with the community...'
      : 'Please login to create a post...'
  }
  className={`w-full resize-none bg-transparent text-brown placeholder:text-[#9b8b7d] focus:outline-none text-base leading-relaxed ${
    !isLoggedIn
      ? 'opacity-50 cursor-not-allowed'
      : ''
  }`}
/>
          {/* <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={3}
            placeholder='Share an update with the community...'
            className='w-full resize-none bg-transparent text-brown placeholder:text-[#9b8b7d] focus:outline-none text-base leading-relaxed'
          /> */}
                <input
                  ref={imageRef}
                  type='file'
                  accept='image/*'
                  className='hidden'
                  onChange={handleImageChange}
                />

                <input
                  ref={fileRef}
                  type='file'
                  className='hidden'
                  onChange={handleFileChange}
                />
          <div className='flex items-center justify-between mt-4 pt-4 border-t border-border'>
            <div className='flex gap-3 text-muted'>
              <button
  type='button'
  disabled={!isLoggedIn}
  aria-label='Add image'
  onClick={() => imageRef.current.click()}
  className={`p-2 rounded-full transition ${
    isLoggedIn
      ? 'hover:bg-[#f5efe6] hover:text-gold'
      : 'opacity-40 cursor-not-allowed'
  }`}
>
  <FaImage />
</button>
              {/* <button
                  type='button'
                  aria-label='Add image'
                  onClick={() => imageRef.current.click()}
                  className='p-2 rounded-full hover:bg-[#f5efe6] hover:text-gold transition'
                >
                  <FaImage />
                </button> */}
                <button
  type='button'
  disabled={!isLoggedIn}
  aria-label='Attach file'
  onClick={() => fileRef.current.click()}
  className={`p-2 rounded-full transition ${
    isLoggedIn
      ? 'hover:bg-[#f5efe6] hover:text-gold'
      : 'opacity-40 cursor-not-allowed'
  }`}
>
  <FaPaperclip />
</button>
                {/* <button
                  type='button'
                  aria-label='Attach file'
                  onClick={() => fileRef.current.click()}
                  className='p-2 rounded-full hover:bg-[#f5efe6] hover:text-gold transition'
                >
                  <FaPaperclip />
                </button> */}
            </div>

            {
  isLoggedIn ? (

    <button
      type='submit'
      className='bg-gradient-to-r from-[#cbc212] to-gold text-white font-semibold px-6 py-2 rounded-full shadow-md hover:scale-105 transition'
    >
      Post
    </button>

  ) : (

    <Link
      to='/login'
      className='flex items-center gap-2 bg-[#f3ede3] border border-[#dcc9b1] text-[#7b4f2f] font-semibold px-5 py-2 rounded-full hover:bg-[#ece2d3] transition'
    >
      <FaLock />
      Login to Post
    </Link>

  )
}
            {/* <button
              type='submit'
              className='bg-gradient-to-r from-[#cbc212] to-gold text-white font-semibold px-6 py-2 rounded-full shadow-md hover:scale-105 transition'
            >
              Post
            </button> */}
          </div>
          {/* FILE PREVIEW */}
<div className='mt-3 space-y-1'>
  
  {selectedImage && (
    <div className='text-sm text-[#7b6b5d]'>
      📷 {selectedImage.name}
    </div>
  )}

  {selectedFile && (
    <div className='text-sm text-[#7b6b5d]'>
      📎 {selectedFile.name}
    </div>
  )}

</div>
        </div>
      </div>
    </form>
  )
}

export default ComposePost





// import { useRef, useState } from 'react'
// import { FaImage, FaPaperclip } from 'react-icons/fa'

// function ComposePost() {
//   const [text, setText] = useState('')

//   const imageRef = useRef(null)
// const fileRef = useRef(null)

// const [selectedImage, setSelectedImage] = useState(null)
// const [selectedFile, setSelectedFile] = useState(null)

  
//   const handleImageChange = (e) => {
//   const file = e.target.files[0]

//   if (file) {
//     setSelectedImage(file)
//   }
// }

// const handleFileChange = (e) => {
//   const file = e.target.files[0]

//   if (file) {
//     setSelectedFile(file)
//   }
// }


// const handleSubmit = (e) => {
//   e.preventDefault()

//   console.log({
//     text,
//     image: selectedImage,
//     file: selectedFile,
//   })

//   setText('')
//   setSelectedImage(null)
//   setSelectedFile(null)

//   if (imageRef.current) imageRef.current.value = ''
//   if (fileRef.current) fileRef.current.value = ''
// }


//   return (
//     <form
//       onSubmit={handleSubmit}
//       className='bg-card border border-border rounded-[28px] p-5 sm:p-6 shadow-sm mb-8'
//     >
//       <div className='flex gap-4'>
//         <img
//           src='https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop'
//           alt='Your profile'
//           className='w-11 h-11 rounded-full object-cover ring-2 ring-[#e6cda8] shrink-0'
//         />
//         <div className='flex-1 min-w-0'>
//           <textarea
//             value={text}
//             onChange={(e) => setText(e.target.value)}
//             rows={3}
//             placeholder='Share an update with the community...'
//             className='w-full resize-none bg-transparent text-brown placeholder:text-[#9b8b7d] focus:outline-none text-base leading-relaxed'
//           />
//                 <input
//   ref={imageRef}
//   type='file'
//   accept='image/*'
//   className='hidden'
//   onChange={handleImageChange}
// />

// <input
//   ref={fileRef}
//   type='file'
//   className='hidden'
//   onChange={handleFileChange}
// />
//           <div className='flex items-center justify-between mt-4 pt-4 border-t border-border'>
//             <div className='flex gap-3 text-muted'>
//               <button
//   type='button'
//   aria-label='Add image'
//   onClick={() => imageRef.current.click()}
//   className='p-2 rounded-full hover:bg-[#f5efe6] hover:text-gold transition'
// >
//   <FaImage />
// </button>
//               <button
//   type='button'
//   aria-label='Attach file'
//   onClick={() => fileRef.current.click()}
//   className='p-2 rounded-full hover:bg-[#f5efe6] hover:text-gold transition'
// >
//   <FaPaperclip />
// </button>
//             </div>
//             <button
//               type='submit'
//               className='bg-gradient-to-r from-[#cbc212] to-gold text-white font-semibold px-6 py-2 rounded-full shadow-md hover:scale-105 transition'
//             >
//               Post
//             </button>
//           </div>
//           {/* FILE PREVIEW */}
// <div className='mt-3 space-y-1'>
  
//   {selectedImage && (
//     <div className='text-sm text-[#7b6b5d]'>
//       📷 {selectedImage.name}
//     </div>
//   )}

//   {selectedFile && (
//     <div className='text-sm text-[#7b6b5d]'>
//       📎 {selectedFile.name}
//     </div>
//   )}

// </div>
//         </div>
//       </div>
//     </form>
//   )
// }

// export default ComposePost
