import React from 'react'
import { Itim } from "next/font/google";

export default function Contact() {
  return (
    <>
    <div>
      <h1 className="text-center text-3xl mt-10">
        สวัสดี Contact
      </h1>
      <h1 className={'text-center text-3xl mt-10 ${itim.className}'}>
        ยินดีต้อนรับเข้าสู่หน้าติดต่อเรา
      </h1>
      <hr className="my-5" />
      <p className="text-center">
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Velit recusandae neque expedita delectus incidunt dolore molestiae vel dolor cumque? Quibusdam.</p>
    </div>
    </>
  )
}
