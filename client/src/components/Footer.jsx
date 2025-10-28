// // import React from 'react'
// // import {Shield} from 'lucide-react'
// // const Footer = () => {
// //   return (
// //    <Footer className="bg-card border-t">
// //     <div className='container mx-auto px-4 py-12'>
// //       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
// //         <div className='space-y-4'>
// //           <div className='flex items-center space-x-3'>
// //             <div className='flex items-center justify-center w-12 h-12 bg-gradient-to-r from-primary to-accent rounded-lg'>
// //             <Shield className="h-6 w-6 text-white" />
// //             </div>
// //             <div>
// //               <h3 className='text-lg font-bold text-foreground'>Disaster AI</h3>
// //               <p className="text-sm text-muted-foreground">Response Platform</p>
// //             </div>
// //           </div>

// //         </div>

// //       </div>
// //     </div>

// //    </Footer>
// //   )
// // }

// // export default Footer
// import { Shield, Mail, Phone, MapPin } from "lucide-react";

// const Footer = () => {
//   const currentYear = new Date().getFullYear();

//   return (
//     <footer className="bg-card border-t">
//       <div className="container mx-auto px-4 py-12">
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
//           {/* Brand */}
//           <div className="space-y-4">
//             <div className="flex items-center space-x-3">
//               <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-r from-primary to-accent rounded-lg">
//                 <Shield className="h-6 w-6 text-white" />
//               </div>
//               <div>
//                 <h3 className="text-lg font-bold text-foreground">DisasterAI</h3>
//                 <p className="text-sm text-muted-foreground">Response Platform</p>
//               </div>
//             </div>
//             <p className="text-muted-foreground text-sm max-w-xs">
//               Intelligent disaster response coordination powered by AI. 
//               Saving lives through technology and human cooperation.
//             </p>
//           </div>

//           {/* Platform */}
//           <div>
//             <h4 className="font-semibold text-foreground mb-4">Platform</h4>
//             <ul className="space-y-2 text-sm text-muted-foreground">
//               <li><a href="#dashboard" className="hover:text-primary transition-colors">Dashboard</a></li>
//               <li><a href="#volunteers" className="hover:text-primary transition-colors">Volunteer Management</a></li>
//               <li><a href="#resources" className="hover:text-primary transition-colors">Resource Allocation</a></li>
//               <li><a href="#donations" className="hover:text-primary transition-colors">Donation Tracking</a></li>
//             </ul>
//           </div>

//           {/* Resources */}
//           <div>
//             <h4 className="font-semibold text-foreground mb-4">Resources</h4>
//             <ul className="space-y-2 text-sm text-muted-foreground">
//               <li><a href="#" className="hover:text-primary transition-colors">Documentation</a></li>
//               <li><a href="#" className="hover:text-primary transition-colors">Training Materials</a></li>
//               <li><a href="#" className="hover:text-primary transition-colors">Best Practices</a></li>
//               <li><a href="#" className="hover:text-primary transition-colors">Emergency Protocols</a></li>
//             </ul>
//           </div>

//           {/* Contact */}
//           <div>
//             <h4 className="font-semibold text-foreground mb-4">Emergency Contact</h4>
//             <ul className="space-y-3 text-sm text-muted-foreground">
//               <li className="flex items-center gap-2">
//                 <Phone className="h-4 w-4 text-emergency" />
//                 <span>24/7 Emergency: 911</span>
//               </li>
//               <li className="flex items-center gap-2">
//                 <Mail className="h-4 w-4 text-primary" />
//                 <span>support@disasterai.org</span>
//               </li>
//               <li className="flex items-center gap-2">
//                 <MapPin className="h-4 w-4 text-accent" />
//                 <span>Global Operations Center</span>
//               </li>
//             </ul>
//           </div>
//         </div>

//         <div className="border-t mt-8 pt-8">
//           <div className="flex flex-col md:flex-row items-center justify-between">
//             <p className="text-muted-foreground text-sm">
//               © {currentYear} DisasterAI Response Platform. Built with humanitarian purpose.
//             </p>
//             <div className="flex items-center gap-6 mt-4 md:mt-0 text-sm text-muted-foreground">
//               <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
//               <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
//               <a href="#" className="hover:text-primary transition-colors">Emergency Guidelines</a>
//             </div>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;