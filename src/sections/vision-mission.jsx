import eye from '../assets/eye.png'
import flag from '../assets/flag.png'
import mark from '../assets/mark.png'
import integrity from '../assets/integrity.png'
import innovation from '../assets/innovation.png'
import inclusivity from '../assets/inclusivity.png'
import collaboration from '../assets/collaboration.png'


export default function VisionMission() {

    const values = [
        { id: 1, icon: integrity, title: 'Integrity', animation : 'slide-in-left'},
        { id: 2, icon : innovation, title: 'Innovation', animation : 'slide-in-down'},
        {id: 3, icon :  collaboration, title: 'Collaboration', animation : 'slide-in-down'},
        {id: 4, icon : inclusivity, title: 'Inclusivity', animation: 'slide-in-right'}
    ]

    return(
        <>
       <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-start px-4 sm:px-8 py-8">
  
 
  <div className="flex flex-col gap-4 p-6 rounded-2xl shadow-xs">
 
    <div className="flex items-center gap-3 slide-in-left">
      <img src={eye} alt="Vision Icon" className="w-6 h-6 object-contain" />
      <h2 className="font-bold text-2xl ">
        Visi
      </h2>
    </div>

   
    <p className="italic text-lg  leading-relaxed slide-in-left">
      "Menjadikan HIMA sebagai episentrum inovasi mahasiswa yang adaptif, kolaboratif, dan berdampak nyata bagi lingkungan akademik dan masyarakat luas di era digital."
    </p>
  </div>

 
  <div className="flex flex-col gap-4 p-6 rounded-2xl shadow-xs slide-in-right">
 
    <div className="flex items-center gap-3 mb-2">
      <img src={flag} alt="Mission Icon" className="w-6 h-6 object-contain" />
      <h2 className="font-bold text-2xl">
        Misi Utama
      </h2>
    </div>

   
    <ul className="flex flex-col gap-3">
      <li className="flex items-start gap-3">
        <img src={mark} alt="Check Mark" className="w-5 h-5 shrink-0 mt-0.5 object-contain" />
        <span className=" text-base">
          Membangun sistem kaderisasi yang inklusif dan berkelanjutan.
        </span>
      </li>

      <li className="flex items-start gap-3">
        <img src={mark} alt="Check Mark" className="w-5 h-5 shrink-0 mt-0.5 object-contain" />
        <span className=" text-base">
          Meningkatkan kualitas kegiatan akademik serta riset teknologi mahasiswa.
        </span>
      </li>

      <li className="flex items-start gap-3">
        <img src={mark} alt="Check Mark" className="w-5 h-5 shrink-0 mt-0.5 object-contain" />
        <span className=" text-base">
          Mendorong pengabdian masyarakat berbasis produk digital dan teknologi tepat guna.
        </span>
      </li>
    </ul>
  </div>

</div>

<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
   {values.map((value) => ( 
        <div key={value.id} className={`p-6 rounded-2xl ${value.animation}`  }>
                <div className='items-center justify-center flex'>
                     <img  src={value.icon}></img>
                </div>
               
                <h3 className='font-bold text-lg mt-2 text-center'>{value.title}</h3>
        </div>
    ))}
</div>
        </>
    )
}