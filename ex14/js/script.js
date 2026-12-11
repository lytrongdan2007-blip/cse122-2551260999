const kyQuan = [
    {
        ten: "Vịnh Hạ Long",
        anh: "images/1-vinh-ha-long.jpg",
        moTa: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh."
    },
    {
        ten: "Hang Sơn Đoòng",
        anh: "images/2-son-doong.jpg",
        moTa: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình."
    },
    {
        ten: "Thác Bản Giốc",
        anh: "images/3-thac-ban-gioc.jpg",
        moTa: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng."
    },
    {
        ten: "Fansipan",
        anh: "images/4-fansipan.jpg",
        moTa: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai."
    },
    {
        ten: "Đồng bằng sông Cửu Long",
        anh: "images/5-mekong.jpg",
        moTa: "Vựa lúa, miệt vườn sông nước trù phú của miền Nam."
    },
    {
        ten: "Động Phong Nha",
        anh: "images/6-phong-nha.jpg",
        moTa: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới."
    }
];

const wonderGrid = document.getElementById("wonder-grid");

function renderWonders() {
    kyQuan.forEach(function (wonder, index) {
        const card = document.createElement("article");
        card.className = "wonder-card";
        card.tabIndex = 0;

        const image = document.createElement("img");
        image.src = wonder.anh;
        image.alt = wonder.ten;
        image.loading = "lazy";
        image.width = 2688;
        image.height = 1512;

        const content = document.createElement("div");
        content.className = "card-content";

        const title = document.createElement("h2");
        title.textContent = `${index + 1}. ${wonder.ten}`;

        const description = document.createElement("p");
        description.textContent = wonder.moTa;

        content.append(title, description);
        card.append(image, content);
        wonderGrid.append(card);
    });
}

document.addEventListener("DOMContentLoaded", renderWonders);
