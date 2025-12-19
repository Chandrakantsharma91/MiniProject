// Sample Hostel Data
const hostels = [
  { name: "Sunrise Hostel", location: "Delhi", price: 3000, image: "https://onefamhostels.com/wp-content/uploads/2025/05/17onefamamstel-bedroom-12bed-bunkbed-scaled.jpg" },
  { name: "BlueSky PG", location: "Noida", price: 3500, image: "https://img.freepik.com/premium-photo/modern-hostel-dorm-room-with-double-single-beds-nightstands-lamps-curtains-comfortable_1268487-11653.jpg" },
  { name: "Green View Hostel", location: "Gurgaon", price: 2800, image: "https://img.freepik.com/premium-photo/hostel-interior-bedroom-generative-ai_874904-15955.jpg?semt=ais_hybrid&w=740&q=80" },
  { name: "City Comfort Hostel", location: "Bangalore", price: 4000, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWWBseXjxlpfMUNJ9A4DaarQo3ik7ZajqJGzhcygfIsQvtYIfO4s3Lti3dI13woKYM35A&usqp=CAU" },
  { name: "Elite Stay PG", location: "Mumbai", price: 5000, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS77io0eorBHW1CJJURf5CuMYajY9etNZxjzPjCpV3BoSc108l8HumLDQEZOgGvlUZ9ONU&usqp=CAU" },
  { name: "River Side Hostel", location: "Pune", price: 3200, image: "https://www.researchgate.net/publication/316041202/figure/fig3/AS:669952629563413@1536740562771/nterior-of-a-typical-dormitory-space-in-a-hostel-photo-Balazs-Danyi.ppm" },
  { name: "Urban Nest Hostel", location: "Hyderabad", price: 4500, image: "https://d3sdr36o18yw4x.cloudfront.net/cheapsleep.www/uploads/8_bed_1st.jpg" },
  { name: "Comfort Living PG", location: "Chennai", price: 3800, image: "https://images.unsplash.com/photo-1709805619372-40de3f158e83?q=80&w=1195&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
  { name: "Happy Stay Hostel", location: "Jaipur", price: 2900, image: "https://images.unsplash.com/photo-1623625434462-e5e42318ae49?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
  { name: "Metro View Hostel", location: "Kolkata", price: 4100, image: "https://plus.unsplash.com/premium_photo-1717026785279-1b11d8255f9b?q=80&w=1157&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
  { name: "Campus Connect PG", location: "Lucknow", price: 2700, image: "https://images.trvl-media.com/lodging/13000000/12780000/12778500/12778479/fcb989fe.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill" },
  { name: "Golden Leaf Hostel", location: "Indore", price: 3000, image: "https://cf.bstatic.com/xdata/images/hotel/max1024x768/595737006.jpg?k=79b5379060290a2bf6313158f7133ef0f8501ba24735eb5b1646b6c5cfd96f91&o=&hp=1" },
  { name: "Skyline Hostel", location: "Ahmedabad", price: 3400, image: "https://media.istockphoto.com/id/1208347864/photo/friends-planning-trip-on-bunkbed-in-dorm-room.jpg?s=2048x2048&w=is&k=20&c=dBUq1Mmfrt6DzvwmOWxsTSYpxSKDDTq4-VhnXGaz3EA=" }
];


const hostelList = document.getElementById("hostelList");

// Display all hostels on load
window.onload = () => {
  if (hostelList) displayHostels(hostels);
};

function displayHostels(data) {
  hostelList.innerHTML = "";
  data.forEach(hostel => {
    const card = document.createElement("div");
    card.classList.add("hostel-card");
    card.innerHTML = `
      <img src="${hostel.image}" alt="${hostel.name}">
      <h3>${hostel.name}</h3>
      <p>Location: ${hostel.location}</p>
      <p>Price: ₹${hostel.price}/month</p>
      <button onclick="openModal('${hostel.name}')">Book Now</button>
    `;
    hostelList.appendChild(card);
  });
}

function searchHostels() {
  const query = document.getElementById("searchInput").value.toLowerCase();
  const filtered = hostels.filter(hostel =>
    hostel.name.toLowerCase().includes(query) ||
    hostel.location.toLowerCase().includes(query)
  );
  displayHostels(filtered);
}

// Booking Modal
function openModal(hostelName) {
  document.getElementById("bookingModal").style.display = "flex";
  localStorage.setItem("selectedHostel", hostelName);
}

function closeModal() {
  document.getElementById("bookingModal").style.display = "none";
}

function confirmBooking(event) {
  event.preventDefault();
  const hostel = localStorage.getItem("selectedHostel");
  const name = document.getElementById("studentName").value;
  const email = document.getElementById("studentEmail").value;

  alert(`Booking confirmed for ${hostel}\nName: ${name}\nEmail: ${email}`);
  closeModal();
}

// Authentication Logic
function register(event) {
  event.preventDefault();
  const name = document.getElementById("registerName").value;
  const email = document.getElementById("registerEmail").value; 
  const password = document.getElementById("registerPassword").value;

  localStorage.setItem("user", JSON.stringify({ name, email, password }));
  alert("Registration successful!");
  window.location.href = "login.html";
}

function login(event) {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;
  const user = JSON.parse(localStorage.getItem("user"));

  if (user && user.email === email && user.password === password) {
    alert("Login successful!");
    window.location.href = "index.html";
  } else {
    alert("Invalid credentials!");
  }
}
