const accept = document.getElementById("accept");
const reject = document.getElementById("reject");
const hint = document.getElementById("hint");

const success = document.getElementById("success");
const again = document.getElementById("again");

let acceptScale = 1;
let clicks = 0;


/* =========================
   ACCEPT
========================= */

accept.addEventListener("click", () => {

    success.classList.add("show");

    for (let i = 0; i < 35; i++) {

        setTimeout(() => {
            createParticle();
        }, i * 50);

    }
});


/* =========================
   REJECT
========================= */

reject.addEventListener("click", () => {

    clicks++;

    /* =========================
       ĐỒNG Ý TO DẦN
    ========================= */

    acceptScale += 0.18;

    accept.style.transform =
        `scale(${acceptScale})`;


    /* =========================
       KHÔNG BAO GIỜ NHỎ DẦN
    ========================= */

    const rejectScale =
        1 / acceptScale;

    reject.style.transform =
        `scale(${rejectScale})`;


    /* =========================
       CARD TO DẦN NHẸ
    ========================= */

    const cardScale =
        Math.min(
            1 + clicks * 0.025,
            1.15
        );

    document.querySelector(".card").style.transform =
        `scale(${cardScale})`;


    /* =========================
       NÚT TỪ CHỐI LÙI VỀ GÓC PHẢI
    ========================= */

    const moveRight =
        Math.min(clicks * 18, 110);

    const moveDown =
        Math.min(clicks * 12, 75);

    reject.style.marginLeft =
        `${moveRight}px`;

    reject.style.marginTop =
        `${moveDown}px`;


    /* =========================
       GLOW TĂNG DẦN
    ========================= */

    const glowSize =
        Math.min(
            18 + clicks * 8,
            80
        );

    const glowOpacity =
        Math.min(
            0.35 + clicks * 0.06,
            0.9
        );

    accept.style.boxShadow = `
        0 10px ${glowSize}px
        rgba(237, 40, 116, ${glowOpacity}),

        0 0 ${glowSize * 1.5}px
        rgba(255, 79, 145, ${glowOpacity * 0.5})
    `;


    /* =========================
       MESSAGE
    ========================= */

    const messages = [
        "Ủa... suy nghĩ lại đi mà 🥺",
        "Bạn chắc chưa đó? 😭",
        "Tui biết bạn không nỡ đâu 🥹",
        "Thôi màaaa 💗",
        "Nút kia đang to lên đấy 🗿",
        "Bạn càng bấm tui càng có lợi 😭",
        "Đừng tự làm khó mình nữa mà 🥺",
        "Lần cuối nha... 💗"
    ];

    hint.textContent =
        messages[
            Math.min(
                clicks - 1,
                messages.length - 1
            )
        ];
});/* =========================
AGAIN
========================= */

again.addEventListener("click", () => {

 /* Đóng màn hình thành công */
 success.classList.remove("show");


 /* Reset số lần bấm */
 clicks = 0;

 acceptScale = 1;


 /* Reset nút Đồng ý */
 accept.style.transform =
     "scale(1)";

 accept.style.boxShadow = `
     0 10px 25px
     rgba(237,40,116,0.3),

     0 0 15px
     rgba(255,79,145,0.35)
 `;


 /* Reset nút Không bao giờ */
 reject.style.transform =
     "scale(1)";

 reject.style.marginLeft =
     "0px";

 reject.style.marginTop =
     "0px";


 /* Reset kích thước card */
 document.querySelector(".card").style.transform =
     "scale(1)";


 /* Reset lời nhắc */
 hint.textContent =
     "Chọn một nút đi mà...";

});