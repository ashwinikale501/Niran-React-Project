// // CaptchaDisplay.tsx
// import React from 'react';

// const CaptchaDisplay = () => {
//   const captchaChars = ['B', 'Q', 'R', 'V', 'O'];

//   return (
//     <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center p-6">
//       <div className="bg-gray-800 rounded-lg shadow-lg p-6 w-full max-w-md space-y-6">
//         {/* CAPTCHA Boxes */}
//         <div className="flex justify-between">
//           {captchaChars.map((char, index) => (
//             <div
//               key={index}
//               className="w-14 h-14 bg-black flex items-center justify-center text-2xl font-bold rounded"
//             >
//               {char}
//             </div>
//           ))}
//         </div>

//         {/* Contact Info */}
//         <div className="space-y-1 text-sm">
//           <p>Email: <span className="text-gray-300">example@example.com</span></p>
//           <p>Phone: <span className="text-gray-300">+1 800 555 5555</span></p>
//         </div>

//         {/* Passcode */}
//         <div className="text-sm">
//           Passcode: <span className="text-green-400 font-mono">BQRVO-AJDKM</span>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CaptchaDisplay;
