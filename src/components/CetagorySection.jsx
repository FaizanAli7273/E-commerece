
import ManCetagory from "../picture/Men2.png"
import WomanCetagory from "../picture/womn2.png"
import KidCetagory from "../picture/Kids2.png"


    const Cetagories = [
  {
    title: 'Men Cetagory',
    imageUrl: ManCetagory,
  },
  {
    title: 'Women Cetagory',
    imageUrl: WomanCetagory,
  },
  {
    title: 'Kids Cetagory',
    imageUrl: KidCetagory,
  },
];

const CetagorySection = () => {

  return (
  <div className="container mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6">
 {Cetagories.map((cetagory,index)=>(

  <div key={index} className='relative h-64 transform transition-transform duration-300 hover:scale-105 rounded-lg'>
    <img src={cetagory.imageUrl} alt="" className="w-full h-full object-cover rounded-lg shadow-md"/>
    <div className="absolute top-20 left-12">
      <p className="text-xl font-bold">{cetagory.title}</p>
      <p className="text-black-600">View All</p>
    </div>
  </div>
 ))}
  </div>
  )
}

export default CetagorySection