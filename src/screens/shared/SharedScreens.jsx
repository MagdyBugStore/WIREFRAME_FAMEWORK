// --- S01_Splash ---
import React from "react";
import Phone from "../../components/ui/Phone";

export function S01_Splash() {
  return (
    <Phone>
      <div
        style={{
          flex: 1,
          background: "var(--g800)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "40px 32px",
        }}
      >
        <div
          style={{
            width: 72,
            height: 72,
            background: "var(--g600)",
            borderRadius: 20,
            marginBottom: 20,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              background: "var(--g300)",
              borderRadius: 10,
            }}
          ></div>
        </div>
        <div
          style={{
            fontSize: 32,
            fontWeight: 700,
            color: "#fff",
            letterSpacing: -1,
            marginBottom: 8,
            fontFamily: "var(--sans)",
          }}
        >
          وصّلني
        </div>
        <div
          style={{
            fontSize: 12,
            color: "var(--g400)",
            fontFamily: "var(--mono)",
            letterSpacing: ".06em",
          }}
        >
          WASALNI
        </div>
        <div
          style={{
            marginTop: 60,
            width: 36,
            height: 4,
            background: "var(--g600)",
            borderRadius: 2,
          }}
        ></div>
      </div>
    </Phone>
  );
}

// --- S02a_OnboardingSlide1 ---
export function S02a_OnboardingSlide1() {
  return (
    <Phone>
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          background: "#fff",
        }}
      >
        <div
          style={{
            flex: 1,
            background: "var(--g200)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            minHeight: 340,
            position: "relative",
          }}
        >
          <div
            style={{
              width: 140,
              height: 100,
              background: "var(--g400)",
              borderRadius: 16,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: 60,
                height: 30,
                background: "var(--g600)",
                borderRadius: 8,
              }}
            ></div>
          </div>
          <div
            style={{
              position: "absolute",
              top: 20,
              right: 20,
              display: "flex",
              gap: 6,
            }}
          >
            <div
              style={{
                width: 20,
                height: 4,
                background: "var(--g700)",
                borderRadius: 2,
              }}
            ></div>
            <div
              style={{
                width: 6,
                height: 4,
                background: "var(--g300)",
                borderRadius: 2,
              }}
            ></div>
            <div
              style={{
                width: 6,
                height: 4,
                background: "var(--g300)",
                borderRadius: 2,
              }}
            ></div>
          </div>
        </div>
        <div style={{ padding: "28px 28px 40px" }}>
          <div
            style={{
              fontFamily: "var(--mono)",
              fontSize: 9,
              color: "var(--g400)",
              textTransform: "uppercase",
              letterSpacing: ".1em",
              marginBottom: 10,
            }}
          >
            01 / 03
          </div>
          <div
            style={{
              fontSize: 22,
              fontWeight: 700,
              color: "var(--g800)",
              marginBottom: 10,
              lineHeight: 1.3,
            }}
          >
            اركب براحتك في أي وقت
          </div>
          <div
            style={{
              fontSize: 13,
              color: "var(--g500)",
              lineHeight: 1.6,
              marginBottom: 28,
            }}
          >
            عربيات، موتوسيكلات، وتوكتوكات في متناول إيدك على طول
          </div>
          <div
            className="btn-cta"
            style={{ display: "block", textAlign: "center" }}
          >
            التالي
          </div>
        </div>
      </div>
    </Phone>
  );
}

// --- S02b_OnboardingSlide2 ---
export function S02b_OnboardingSlide2() {
  return (
    <Phone>
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          background: "#fff",
        }}
      >
        <div
          style={{
            flex: 1,
            background: "var(--g200)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            minHeight: 340,
            position: "relative",
          }}
        >
          <div style={{ position: "relative", width: 160, height: 160 }}>
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "var(--g400)",
                borderRadius: "50%",
              }}
            ></div>
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%,-50%)",
                width: 40,
                height: 40,
                background: "var(--g700)",
                borderRadius: "50%",
                border: "3px solid #fff",
              }}
            ></div>
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <div
                key={deg}
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  width: 20,
                  height: 20,
                  background: "var(--g600)",
                  borderRadius: "50%",
                  transform: `translate(-50%,-50%) rotate(${deg}deg) translateY(-60px)`,
                  border: "2px solid var(--g300)",
                }}
              ></div>
            ))}
          </div>
          <div
            style={{
              position: "absolute",
              top: 20,
              right: 20,
              display: "flex",
              gap: 6,
            }}
          >
            <div
              style={{
                width: 6,
                height: 4,
                background: "var(--g300)",
                borderRadius: 2,
              }}
            ></div>
            <div
              style={{
                width: 20,
                height: 4,
                background: "var(--g700)",
                borderRadius: 2,
              }}
            ></div>
            <div
              style={{
                width: 6,
                height: 4,
                background: "var(--g300)",
                borderRadius: 2,
              }}
            ></div>
          </div>
        </div>
        <div style={{ padding: "28px 28px 40px" }}>
          <div
            style={{
              fontFamily: "var(--mono)",
              fontSize: 9,
              color: "var(--g400)",
              textTransform: "uppercase",
              letterSpacing: ".1em",
              marginBottom: 10,
            }}
          >
            02 / 03
          </div>
          <div
            style={{
              fontSize: 22,
              fontWeight: 700,
              color: "var(--g800)",
              marginBottom: 10,
              lineHeight: 1.3,
            }}
          >
            شوف الكباتن قريبين منك
          </div>
          <div
            style={{
              fontSize: 13,
              color: "var(--g500)",
              lineHeight: 1.6,
              marginBottom: 28,
            }}
          >
            خريطة لحظية بتوريك كل الكباتن المتاحين وحالتهم
          </div>
          <div
            className="btn-cta"
            style={{ display: "block", textAlign: "center" }}
          >
            التالي
          </div>
        </div>
      </div>
    </Phone>
  );
}

// --- S02c_OnboardingSlide3 ---
export function S02c_OnboardingSlide3() {
  return (
    <Phone>
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          background: "#fff",
        }}
      >
        <div
          style={{
            flex: 1,
            background: "var(--g200)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            minHeight: 340,
            position: "relative",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 10,
              width: 220,
            }}
          >
            {["اتصل مباشرة", "تتبع رحلتك", "قيّم التجربة"].map((t, i) => (
              <div
                key={i}
                style={{
                  background: "#fff",
                  borderRadius: 10,
                  padding: "10px 14px",
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  border: "1px solid var(--g300)",
                }}
              >
                <div
                  style={{
                    width: 28,
                    height: 28,
                    background: i === 0 ? "var(--g700)" : "var(--g300)",
                    borderRadius: "50%",
                    flexShrink: 0,
                  }}
                ></div>
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    color: "var(--g700)",
                    fontFamily: "var(--mono)",
                  }}
                >
                  {t}
                </div>
              </div>
            ))}
          </div>
          <div
            style={{
              position: "absolute",
              top: 20,
              right: 20,
              display: "flex",
              gap: 6,
            }}
          >
            <div
              style={{
                width: 6,
                height: 4,
                background: "var(--g300)",
                borderRadius: 2,
              }}
            ></div>
            <div
              style={{
                width: 6,
                height: 4,
                background: "var(--g300)",
                borderRadius: 2,
              }}
            ></div>
            <div
              style={{
                width: 20,
                height: 4,
                background: "var(--g700)",
                borderRadius: 2,
              }}
            ></div>
          </div>
        </div>
        <div style={{ padding: "28px 28px 40px" }}>
          <div
            style={{
              fontFamily: "var(--mono)",
              fontSize: 9,
              color: "var(--g400)",
              textTransform: "uppercase",
              letterSpacing: ".1em",
              marginBottom: 10,
            }}
          >
            03 / 03
          </div>
          <div
            style={{
              fontSize: 22,
              fontWeight: 700,
              color: "var(--g800)",
              marginBottom: 10,
              lineHeight: 1.3,
            }}
          >
            تواصل وتابع بسهولة
          </div>
          <div
            style={{
              fontSize: 13,
              color: "var(--g500)",
              lineHeight: 1.6,
              marginBottom: 28,
            }}
          >
            اتصل بالكابتن مباشرة وتابع رحلتك لحد ما توصل
          </div>
          <div
            className="btn-cta"
            style={{ display: "block", textAlign: "center" }}
          >
            ابدأ دلوقتي
          </div>
        </div>
      </div>
    </Phone>
  );
}

// --- S03_RoleSelect ---
export function S03_RoleSelect() {
  return (
    <Phone>
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          background: "#fff",
        }}
      >
        <div style={{ background: "var(--g800)", padding: "36px 28px 28px" }}>
          <div
            style={{
              fontFamily: "var(--mono)",
              fontSize: 9,
              color: "var(--g500)",
              textTransform: "uppercase",
              letterSpacing: ".1em",
              marginBottom: 8,
            }}
          >
            مرحباً بك في
          </div>
          <div
            style={{
              fontSize: 28,
              fontWeight: 700,
              color: "#fff",
              letterSpacing: -1,
            }}
          >
            وصّلني
          </div>
        </div>
        <div
          style={{
            flex: 1,
            padding: "28px 20px 32px",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div
            style={{
              fontSize: 16,
              fontWeight: 600,
              color: "var(--g800)",
              marginBottom: 6,
            }}
          >
            أنا هنا عشان...
          </div>
          <div
            style={{
              fontFamily: "var(--mono)",
              fontSize: 10,
              color: "var(--g500)",
              marginBottom: 24,
            }}
          >
            اختار دورك عشان نوضالك التجربة المناسبة
          </div>
          <div className="rcards" style={{ marginBottom: 24 }}>
            <div className="rcard on">
              <div className="rcard-icon"></div>
              <div className="rcard-lbl">راكب</div>
              <div className="rcard-desc">أطلب توصيلة أو توكتوك</div>
            </div>
            <div className="rcard">
              <div className="rcard-icon"></div>
              <div className="rcard-lbl">كابتن</div>
              <div className="rcard-desc">اشتغل كسواق واكسب</div>
            </div>
          </div>
          <div style={{ marginTop: "auto" }}>
            <div
              style={{
                textAlign: "center",
                marginBottom: 14,
                fontFamily: "var(--mono)",
                fontSize: 9,
                color: "var(--g400)",
              }}
            >
              بالمتابعة توافق على{" "}
              <span style={{ color: "var(--g600)", textDecoration: "underline" }}>
                الشروط والأحكام
              </span>
            </div>
            <div
              className="btn-cta"
              style={{ display: "block", textAlign: "center" }}
            >
              متابعة
            </div>
          </div>
        </div>
      </div>
    </Phone>
  );
}
