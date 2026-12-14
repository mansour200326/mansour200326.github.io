document.querySelectorAll(".mnav nav a").forEach(function(e){e.addEventListener("click",function(){var t=e.closest("details");t&&t.removeAttribute("open")})});
