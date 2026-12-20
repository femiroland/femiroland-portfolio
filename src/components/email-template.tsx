import * as React from "react";

interface EmailTemplateProps {
  fullName: string;
  email: string;
  message: string;
}

export const EmailTemplate: React.FC<
  Readonly<EmailTemplateProps>
> = ({ fullName, email, message }) => (
  <div
    style={{
      backgroundColor: "#f5f5f5",
      padding: "40px 20px",
      fontFamily: "Arial, Helvetica, sans-serif",
    }}
  >
    <div
      style={{
        maxWidth: "560px",
        margin: "0 auto",
        backgroundColor: "#ffffff",
        border: "1px solid #e5e5e5",
        borderRadius: "12px",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          backgroundColor: "#111111",
          padding: "28px 32px",
        }}
      >
        <p
          style={{
            color: "#a3a3a3",
            fontSize: "11px",
            letterSpacing: "2px",
            textTransform: "uppercase",
            margin: "0 0 12px",
          }}
        >
          Portfolio enquiry
        </p>

        <h1
          style={{
            color: "#ffffff",
            fontSize: "24px",
            fontWeight: 600,
            margin: 0,
          }}
        >
          New message received.
        </h1>
      </div>

      <div style={{ padding: "32px" }}>
        <p style={{ color: "#525252", fontSize: "14px", margin: "0 0 8px" }}>
          Hello Femi,
        </p>

        <p style={{ color: "#525252", fontSize: "14px", lineHeight: 1.6 }}>
          Someone has reached out through your portfolio contact form.
          Here are their details:
        </p>

        <div
          style={{
            backgroundColor: "#fafafa",
            border: "1px solid #eeeeee",
            borderRadius: "8px",
            padding: "20px",
            marginTop: "24px",
          }}
        >
          <p style={{ color: "#737373", fontSize: "11px", margin: "0 0 6px" }}>
            NAME
          </p>

          <p
            style={{
              color: "#171717",
              fontSize: "15px",
              fontWeight: 600,
              margin: "0 0 18px",
            }}
          >
            {fullName}
          </p>

          <p style={{ color: "#737373", fontSize: "11px", margin: "0 0 6px" }}>
            EMAIL ADDRESS
          </p>

          <p style={{ fontSize: "15px", margin: 0 }}>
            <a
              href={`mailto:${email}`}
              style={{ color: "#171717", textDecoration: "underline" }}
            >
              {email}
            </a>
          </p>
        </div>

        <div style={{ marginTop: "28px" }}>
          <p
            style={{
              color: "#737373",
              fontSize: "11px",
              letterSpacing: "1px",
              margin: "0 0 12px",
              textTransform: "uppercase",
            }}
          >
            Message
          </p>

          <div
            style={{
              borderLeft: "3px solid #171717",
              paddingLeft: "16px",
            }}
          >
            <p
              style={{
                color: "#404040",
                fontSize: "14px",
                lineHeight: 1.8,
                margin: 0,
                whiteSpace: "pre-wrap",
              }}
            >
              {message}
            </p>
          </div>
        </div>

        <div
          style={{
            borderTop: "1px solid #eeeeee",
            marginTop: "32px",
            paddingTop: "20px",
          }}
        >
          <p style={{ color: "#a3a3a3", fontSize: "12px", margin: 0 }}>
            Sent through femiroland.online
          </p>
        </div>
      </div>
    </div>
  </div>
);
