const getUserBtn = document.getElementById("getUserBtn");
const userCard = document.getElementById("userCard");
const statusText = document.getElementById("statusText");
const userImage = document.getElementById("userImage");
const userName = document.getElementById("userName");
const userEmail = document.getElementById("userEmail");
const userPhone = document.getElementById("userPhone");
const userCountry = document.getElementById("userCountry");

async function fetchRandomUser() {
  statusText.textContent = "Loading user...";
  userCard.classList.add("hidden");

  try {
    const response = await fetch("https://randomuser.me/api/");

    if (!response.ok) {
      throw new Error("Failed to fetch user data");
    }

    const data = await response.json();
    const user = data.results[0];

    userImage.src = user.picture.large;
    userImage.alt = `${user.name.first} ${user.name.last}`;
    userName.textContent = `${user.name.first} ${user.name.last}`;
    userEmail.textContent = user.email;
    userPhone.textContent = user.phone;
    userCountry.textContent = user.location.country;

    statusText.textContent = "";
    userCard.classList.remove("hidden");
  } catch (error) {
    statusText.textContent = "Error: Could not load user. Please try again.";
    console.error(error);
  }
}

getUserBtn.addEventListener("click", fetchRandomUser);