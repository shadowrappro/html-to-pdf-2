import { useRef, useState } from "react";
import Header from "./components/header";
import Content from "./components/Content";

const fonts = ["Arial", "Courier New", "Tahoma", "Times New Roman"];

export default function App() {
  const [styles, setStyles] = useState({
    defaultFont: "Times New Roman",
  });
  const [contents, setContents] = useState(() => {
    const saved = localStorage.getItem("data");
    return saved
      ? JSON.parse(saved)
      : {
          name: "John Doe",
          birthday: "date.month.year",
          address: "street, town, postal index",
          phoneNumber: "+998 77 777 7774",
          emailAddress: "johndoe@gmail.com",
          imageAdress: "/images/noneUser.png",
        };
  });

  const [editMode, setEditMode] = useState(false);

  const contentRef = useRef();

  function handleFont(value) {
    setStyles((prev) => {
      return { ...prev, defaultFont: value };
    });
  }

  function download(file) {
    const url = URL.createObjectURL(file);

    const a = document.createElement("a");

    a.href = url;

    a.download = "resume.pdf";

    a.click();

    URL.revokeObjectURL(url);
  }

  function generate() {
    fetch("http://localhost:20000/url", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        html: contentRef.current.innerHTML,
      }),
    })
      .then((res) => {
        return res.blob();
      })
      .then((res) => {
        download(res);
      });
  }
  return (
    <div>
      <Header
        fonts={fonts}
        styles={styles}
        // generate={generate}
        handleFont={handleFont}
        setEditMode={setEditMode}
        contents={contents}
        setContents={setContents}
        generate={generate}
        // setGenerate={setGenerate}
      />
      <Content
        styles={styles}
        editMode={editMode}
        contents={contents}
        setContents={setContents}
        contentRef={contentRef}
      />
    </div>
  );
}
