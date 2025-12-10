export default function Content({
  styles,
  editMode,
  contents,
  setContents,
  contentRef,
}) {
  function handleFile(e) {
    const file = e.target.files[0];
    const imageUrl = URL.createObjectURL(file);
    setContents((prev) => ({ ...prev, imageAdress: imageUrl }));
  }

  return (
    <div
      ref={contentRef}
      style={{
        width: "100%",
        maxWidth: "900px",
        margin: "auto",
        marginTop: "150px",
      }}
    >
      <div
        style={{
          border: "1px solid #e5e7eb",
          padding: "30px",
          borderRadius: "6px",
          width: "100%",
          boxSizing: "border-box",
          fontFamily: styles.defaultFont,
        }}
      >
        {editMode ? (
          <input
            type="text"
            defaultValue={contents.name}
            onChange={(e) =>
              setContents((prev) => ({ ...prev, name: e.target.value }))
            }
            style={{
              padding: "6px 10px",
              width: "100%",
              maxWidth: "300px",
              border: "1px solid #ccc",
              borderRadius: "4px",
            }}
          />
        ) : (
          <h1
            style={{
              fontSize: "32px",
              marginBottom: "10px",
              fontWeight: "600",
            }}
          >
            {contents.name}
          </h1>
        )}

        <hr style={{ marginBottom: "30px" }} />

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: "40px",
          }}
        >
          <div style={{ flex: 1 }}>
            <div
              style={{
                marginBottom: "20px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "20px",
              }}
            >
              <h4
                style={{
                  fontWeight: "600",
                  margin: 0,
                  whiteSpace: "nowrap",
                }}
              >
                Name:
              </h4>

              {editMode ? (
                <input
                  type="text"
                  defaultValue={contents.name}
                  onChange={(e) =>
                    setContents((prev) => ({ ...prev, name: e.target.value }))
                  }
                  style={{
                    padding: "6px 10px",
                    width: "100%",
                    maxWidth: "300px",
                    border: "1px solid #ccc",
                    borderRadius: "4px",
                  }}
                />
              ) : (
                <p style={{ margin: 0, textAlign: "right" }}>{contents.name}</p>
              )}
            </div>

            <div
              style={{
                marginBottom: "20px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "20px",
              }}
            >
              <h4
                style={{
                  fontWeight: "600",
                  margin: 0,
                  whiteSpace: "nowrap",
                }}
              >
                Birthday:
              </h4>

              {editMode ? (
                <input
                  type="text"
                  defaultValue={contents.birthday}
                  onChange={(e) =>
                    setContents((prev) => ({
                      ...prev,
                      birthday: e.target.value,
                    }))
                  }
                  style={{
                    padding: "6px 10px",
                    width: "100%",
                    maxWidth: "300px",
                    border: "1px solid #ccc",
                    borderRadius: "4px",
                  }}
                />
              ) : (
                <p style={{ margin: 0, textAlign: "right" }}>
                  {contents.birthday}
                </p>
              )}
            </div>

            <div
              style={{
                marginBottom: "20px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "20px",
              }}
            >
              <h4
                style={{
                  fontWeight: "600",
                  margin: 0,
                  whiteSpace: "nowrap",
                }}
              >
                Address:
              </h4>

              {editMode ? (
                <input
                  type="text"
                  defaultValue={contents.address}
                  onChange={(e) =>
                    setContents((prev) => ({
                      ...prev,
                      address: e.target.value,
                    }))
                  }
                  style={{
                    padding: "6px 10px",
                    width: "100%",
                    maxWidth: "300px",
                    border: "1px solid #ccc",
                    borderRadius: "4px",
                  }}
                />
              ) : (
                <p style={{ margin: 0, textAlign: "right" }}>
                  {contents.address}
                </p>
              )}
            </div>

            <div
              style={{
                marginBottom: "20px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "20px",
              }}
            >
              <h4
                style={{
                  fontWeight: "600",
                  margin: 0,
                  whiteSpace: "nowrap",
                }}
              >
                Phone number:
              </h4>

              {editMode ? (
                <input
                  type="text"
                  defaultValue={contents.phoneNumber}
                  onChange={(e) =>
                    setContents((prev) => ({
                      ...prev,
                      phoneNumber: e.target.value,
                    }))
                  }
                  style={{
                    padding: "6px 10px",
                    width: "100%",
                    maxWidth: "300px",
                    border: "1px solid #ccc",
                    borderRadius: "4px",
                  }}
                />
              ) : (
                <p style={{ margin: 0, textAlign: "right" }}>
                  {contents.phoneNumber}
                </p>
              )}
            </div>

            <div
              style={{
                marginBottom: "20px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "20px",
              }}
            >
              <h4
                style={{
                  fontWeight: "600",
                  margin: 0,
                  whiteSpace: "nowrap",
                }}
              >
                Email Address:
              </h4>

              {editMode ? (
                <input
                  type="text"
                  defaultValue={contents.emailAddress}
                  onChange={(e) =>
                    setContents((prev) => ({
                      ...prev,
                      emailAddress: e.target.value,
                    }))
                  }
                  style={{
                    padding: "6px 10px",
                    width: "100%",
                    maxWidth: "300px",
                    border: "1px solid #ccc",
                    borderRadius: "4px",
                  }}
                />
              ) : (
                <p style={{ margin: 0, textAlign: "right" }}>
                  {contents.emailAddress}
                </p>
              )}
            </div>
          </div>

          <div
            style={{
              width: "180px",
              height: "220px",
              borderRadius: "4px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {editMode ? (
              <label
                class="file-label"
                style={{
                  position: "absolute",
                  zIndex: "2",
                  width: "200px",
                  height: "220px",
                  backgroundColor: "#e5e7eb",
                  borderRadius: "4px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                }}
              >
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: "black",
                  }}
                >
                  <svg
                    width="45"
                    height="45"
                    style={{
                      position: "absolute",
                      zIndex: "7",
                    }}
                    viewBox="0 0 15 15"
                    fill="white"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M11.8536 1.14645C11.6583 0.951184 11.3417 0.951184 11.1465 1.14645L3.71455 8.57836C3.62459 8.66832 3.55263 8.77461 3.50251 8.89155L2.04044 12.303C1.9599 12.491 2.00189 12.709 2.14646 12.8536C2.29103 12.9981 2.50905 13.0401 2.69697 12.9596L6.10847 11.4975C6.2254 11.4474 6.3317 11.3754 6.42166 11.2855L13.8536 3.85355C14.0488 3.65829 14.0488 3.34171 13.8536 3.14645L11.8536 1.14645ZM4.42166 9.28547L11.5 2.20711L12.7929 3.5L5.71455 10.5784L4.21924 11.2192L3.78081 10.7808L4.42166 9.28547Z"
                      fill="currentColor"
                      fill-rule="evenodd"
                      clip-rule="evenodd"
                    ></path>
                  </svg>
                  <img
                    style={{
                      width: "200px",
                      height: "240px",
                      borderRadius: "4px",
                      position: "relative",
                      opacity: "0.5",
                    }}
                    src={contents.imageAdress}
                    alt=""
                  />
                  <input
                    type="file"
                    style={{
                      display: "none",
                    }}
                    onChange={(e) => {
                      handleFile(e);
                    }}
                  />
                </span>
              </label>
            ) : (
              <img
                style={{
                  width: "200px",
                  height: "240px",
                  borderRadius: "4px",
                  position: "relative",
                }}
                src={contents.imageAdress}
                alt=""
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
