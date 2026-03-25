// ====== DATA ======
let songs = JSON.parse(localStorage.getItem("songs")) || [];
let editIndex = -1;

// ====== ELEMENT ======
const songNameInput = document.getElementById("title");
const singerInput = document.getElementById("artist");
const submitBtn = document.getElementById("submitBtn");
const formTitle = document.getElementById("formTitle");
const tableBody = document.getElementById("tableBody");
const searchInput = document.getElementById("search");

// ====== RENDER ======
const render = (list = songs) => {
  tableBody.innerHTML = "";

  list.forEach((song) => {
    tableBody.innerHTML += `
      <tr>
        <td>${song.id}</td>
        <td>${song.name}</td>
        <td>${song.singer}</td>
        <td>
          <button onclick="editSong(${song.id})">Sửa</button>
          <button onclick="deleteSong(${song.id})">Xóa</button>
        </td>
      </tr>
    `;
  });
};

// ====== SAVE ======
const saveToLocal = () => {
  localStorage.setItem("songs", JSON.stringify(songs));
};

// ====== RESET FORM ======
const resetForm = () => {
  songNameInput.value = "";
  singerInput.value = "";
  editIndex = -1;

  formTitle.innerText = "Thêm bài hát";
  submitBtn.innerText = "Thêm";
};

// ====== ADD / UPDATE ======
submitBtn.onclick = () => {
  const name = songNameInput.value.trim();
  const singer = singerInput.value.trim();

  if (!name || !singer) {
    alert("Không được để trống!");
    return;
  }

  if (editIndex === -1) {
    // ADD
    const newSong = {
      id: songs.length ? songs[songs.length - 1].id + 1 : 1,
      name,
      singer
    };
    songs.push(newSong);
  } else {
    // UPDATE
    songs[editIndex].name = name;
    songs[editIndex].singer = singer;
  }

  saveToLocal();
  render();
  resetForm();
};

// ====== EDIT ======
const editSong = (id) => {
  const index = songs.findIndex(song => song.id === id);
  const song = songs[index];

  songNameInput.value = song.name;
  singerInput.value = song.singer;

  editIndex = index;

  formTitle.innerText = "Cập nhật bài hát";
  submitBtn.innerText = "Cập nhật";
};

// ====== DELETE ======
const deleteSong = (id) => {
  if (confirm("Bạn có chắc muốn xóa?")) {
    songs = songs.filter(song => song.id !== id);
    saveToLocal();
    render();
  }
};

// ====== SEARCH ======
searchInput.oninput = () => {
  const keyword = searchInput.value.toLowerCase();

  const filtered = songs.filter(song =>
    song.name.toLowerCase().includes(keyword) ||
    song.singer.toLowerCase().includes(keyword)
  );

  render(filtered);
};

// ====== INIT ======
render();