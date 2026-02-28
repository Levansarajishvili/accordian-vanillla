// აკორდიონი
const accordians = document.querySelectorAll(".accordian");

accordians.forEach(function (accordian) {
    const btn = accordian.querySelector(".accordian-btn");
    btn.addEventListener('click', function () {

        accordians.forEach(function (item) {
            if (item !== accordian) {
                item.classList.remove("show-text");
            }
        });

        accordian.classList.toggle("show-text");
    });
});