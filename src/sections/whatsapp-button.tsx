

import { FloatingWhatsApp } from 'react-floating-whatsapp';

export default function Whatsapp() {
 return (
   <div>
     <FloatingWhatsApp
       phoneNumber="+62895629540686"
       accountName="Hawi"
       avatar="https://as2.ftcdn.net/v2/jpg/05/89/93/27/1000_F_589932782_vQAEAZhHnq1QCGu5ikwrYaQD0Mmurm0N.jpg "

       statusMessage="Typically replies within 1 hour"
       chatMessage="Halo dengan Hawi disini ada yang bisa saya bantu 😊"
       placeholder="Type a message.."
       darkMode={true}
       notification={true}
       notificationDelay={60}
     />
   </div>
 );
}