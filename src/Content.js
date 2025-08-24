import React from "react";
import Container from "react-bootstrap/Container";
import Image from 'react-bootstrap/Image';
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
const Content = () => {
  return (
    <>
      <div className="container mt-3">
        <h2>ประวัติส่วนตัว MARK LEE</h2>
        <div className="mt-4 p-5 bg-info text-white rounded">
          <h1>มาร์คลี</h1>
          <p>
            มาร์คลี (Mark Lee) หรือที่แฟนคลับรู้จักกันในชื่อ “มาร์ค NCT”
            เป็นหนึ่งในสมาชิกที่โดดเด่นของวงบอยแบนด์สัญชาติเกาหลีใต้ NCT
            ซึ่งอยู่ภายใต้การดูแลของบริษัท SM Entertainment
            โดยเขามีบทบาทสำคัญทั้งในด้านแร็ป แต่งเพลง เต้น และร้องเพลง
            มาร์คยังเป็นหนึ่งในสมาชิกไม่กี่คนที่ได้เข้าร่วมยูนิตย่อยหลายยูนิตของ
            NCT เช่น NCT 127, NCT Dream, NCT U และเป็นหนึ่งในสมาชิกของ SuperM
            ซึ่งเป็นโปรเจกต์พิเศษร่วมระหว่าง SM กับ Capitol Records (อเมริกา)
          </p>
        </div>
        <br />
      </div>
      <div className="flex-container">
        <div>
          <Card>
            <Card.Img variant="top" src="mark4.png" />

            <Card.Body>
              <Card.Title>Card Title</Card.Title>
              <Card.Text>ชื่อจริงมาร์ค ลี (Mark Lee)</Card.Text>
              <Button variant="info">Go somewhere</Button>
            </Card.Body>
          </Card>
        </div>
        <div>
          {" "}
          <Card>
            <Card.Img variant="top" src="mark5.png" />
            <Card.Body>
              <Card.Title>Card Title</Card.Title>
              <Card.Text>
                ชื่อเกาหลี 마크 리 / 이민형 (Lee Min-hyung – อี มินฮยอง)
              </Card.Text>
              <Button variant="info">Go somewhere</Button>
            </Card.Body>
          </Card>
        </div>
        <div>
          <Card>
            <Card.Img variant="top" src="mark1.png" />
            <Card.Body>
              <Card.Title>Card Title</Card.Title>
              <Card.Text>
                มาร์คเกิดที่แคนาดา แต่ใช้ชีวิตบางส่วนในนิวยอร์กและแวนคูเวอร์
              </Card.Text>
              <Button variant="info">Go somewhere</Button>
            </Card.Body>
          </Card>
        </div>
        <div>
          <Card>
            <Card.Img variant="top" src="mark3.png" />
            <Card.Body>
              <Card.Title>Card Title</Card.Title>
              <Card.Text>
                เขาผ่านการออดิชั่นเข้าสู่ SM Global Audition ปี 2012 ที่แคนาดา
                และเริ่มฝึกในค่ายตั้งแต่อายุ 13 ปี
              </Card.Text>
              <Button variant="info">Go somewhere</Button>
            </Card.Body>
          </Card>
        </div>
        <div>
          {" "}
          <Card>
            <Card.Img variant="top" src="mark1.png" />
            <Card.Body>
              <Card.Title>Card Title</Card.Title>
              <Card.Text>
                เป็นหนึ่งในสมาชิกของ SM Rookies (กลุ่มเด็กฝึกหัดของ SM)
                ซึ่งเปิดตัวครั้งแรกในปี 2013
              </Card.Text>
              <Button variant="info">Go somewhere</Button>
            </Card.Body>
          </Card>
        </div>
      </div>
      <div className="container mt-3">
        <h2>ผลงานเดี่ยวและความสามารถเฉพาะตัว</h2>
        <div className="mt-4 p-5 bg-info text-white rounded">
          <h1>ผลงาน</h1>
          <p>
            •“Child” (2022) – เพลงที่พูดถึงความสับสน การเติบโต
            และความกดดันในฐานะคนที่อยู่ต่อหน้าสปอตไลต์ตลอดเวลา •“Golden Hour”
            (2023) – เพลงที่แรงและสนุก
            ใช้แนวฮิปฮอปร็อกบอกเล่าเรื่องราวความไม่มั่นใจที่กลายเป็นพลังต่อสู้
            ทั้งสองเพลงนี้แสดงให้เห็นว่า มาร์คไม่ใช่แค่แร็ปเปอร์ที่เก่ง
            แต่ยังเป็นศิลปินที่ใช้ บทเพลงเพื่อสื่อสารความรู้สึกจริงๆ
            เขายังร่วมแต่งเพลงให้ NCT หลายเพลง เช่น “Sticker,” “Cherry Bomb,”
            “Kick It,” และ “We Go Up” ด้วย
          </p>
        </div>
        <br />
      </div>
    </>
  );
};
export default Content;