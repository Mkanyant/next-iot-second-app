import Image from "next/image";
import img1 from "@/assets/images/img1.png"
import img2 from "@/assets/images/img2.png"
import img3 from "@/assets/images/img3.png"


export default function Home() {
  return (
    <>
    <div>
      <h1 className="text-center mt-10">
        สวัสดี Home
      </h1>
      <hr className="my-5" />
      <p className="text-center">
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Velit recusandae neque expedita delectus incidunt dolore molestiae vel dolor cumque? Quibusdam.</p>
        <Image src="/img4.png" alt="wow" width={150} height={150} className="inline" />
        <Image src="/img5.png" alt="wee" width={150} height={150} className="inline" />
        <br /><br /><br />
        <Image src={img1} alt="wee" width={150} height={150} className="inline" />
        <Image src={img2} alt="wee" width={150} height={150} className="inline" />
        <Image src={img3} alt="wee" width={150} height={150} className="inline" />
    </div>
    </>
  );
}
