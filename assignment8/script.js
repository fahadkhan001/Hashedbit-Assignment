function openMovie(movie) {
  localStorage.setItem("movie", movie);
  window.location.href = "movie.html";
}

function bookSeat() {
  window.location.href = "booking.html";
}

document.addEventListener("DOMContentLoaded", () => {
  const movieName = document.getElementById("movieName");
  if (movieName) {
    movieName.innerText = localStorage.getItem("movie");
  }

  if (document.getElementById("bookingId")) {
    document.getElementById("bookingId").innerText =
      "BK" + Math.floor(Math.random() * 100000);

    document.getElementById("name").innerText = localStorage.getItem("name");
    document.getElementById("email").innerText = localStorage.getItem("email");
    document.getElementById("mobile").innerText = localStorage.getItem("mobile");
  }
});

function submitBooking(e) {
  e.preventDefault();

  localStorage.setItem("name", document.getElementById("name").value);
  localStorage.setItem("email", document.getElementById("email").value);
  localStorage.setItem("mobile", document.getElementById("mobile").value);

  window.location.href = "success.html";
}
