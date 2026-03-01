(function () {
    var menuToggle = document.querySelector('.menu-toggle');
    var nav = document.querySelector('.nav');

    if (menuToggle && nav) {
        menuToggle.addEventListener('click', function () {
            nav.classList.toggle('is-open');
            menuToggle.classList.toggle('is-open');
            document.body.classList.toggle('menu-open');
        });

        nav.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                nav.classList.remove('is-open');
                menuToggle.classList.remove('is-open');
                document.body.classList.remove('menu-open');
            });
        });
    }
})();
