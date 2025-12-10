import { useState } from "react";
import styless from "./header.module.css";

export default function index({
  fonts,
  styles,
  handleFont,
  editMode,
  setEditMode,
  contents,
  setContents,
  generate,
}) {
  // function handleGenerate() {
  //   localStorage.setItem("data", JSON.stringify(contents));
  // }

  // let tempChecked = false;
  const [tempChecked, setTempChecked] = useState(false);

  return (
    <div className={styless.container}>
      <select
        className={styless.selection}
        onChange={(evt) => {
          handleFont(evt.currentTarget.value);
        }}
        defaultValue={styles.defaultFont}
      >
        {fonts.map((font) => {
          return (
            <option value={font} key={font}>
              {font}
            </option>
          );
        })}
      </select>

      <div className={styless.headerDivCon}>
        <input
          onChange={(evt) => {
            setTempChecked(evt.currentTarget.checked);
            setEditMode(evt.currentTarget.checked);
          }}
          defaultChecked={editMode}
          type="checkbox"
        />
        <label htmlFor="editMode">
          <span></span>
        </label>
        {tempChecked ? (
          <span
            className={styless.generateSpan}
            style={{
              fontFamily: styles.defaultFont,
              fontWeight: "bold",
            }}
          >
            Generate
          </span>
        ) : (
          <button className={styless.generateButton} onClick={generate}>
            Generate
          </button>
        )}
      </div>
    </div>
  );
}
