document.addEventListener("DOMContentLoaded", function () {
    const accordion = document.querySelector(".accordion");
    const items = accordion.querySelectorAll(".accordion_item");

    items.forEach((item) => {
        const button = item.querySelector(".accordion_button");
        const collapse = item.querySelector(".accordion_collapse");

        button.addEventListener("click", function () {
            const isOpen = item.classList.contains("active");

            // Close all items
            items.forEach((otherItem) => {
                const otherCollapse = otherItem.querySelector(".accordion_collapse");
                otherItem.classList.remove("active");
                otherCollapse.classList.add("collapse");
            });

            // Toggle current item
            if (!isOpen) {
                item.classList.add("active");
                collapse.classList.remove("collapse");
            }
        });
    });
});


document.addEventListener("DOMContentLoaded", function () {
    const selectWraps = document.querySelectorAll('.select_wrap');

    selectWraps.forEach((wrap) => {
        const buttons = wrap.querySelectorAll('.select_btn');

        buttons.forEach((btn) => {
            btn.addEventListener('click', () => {
                // Remove active class from all buttons in this group
                buttons.forEach(b => b.classList.remove('active'));

                // Add active to clicked one
                btn.classList.add('active');
            });
        });
    });
});
