
import xml.etree.ElementTree as ET

# Tao file draw.io
mx = ET.Element("mxfile", host="app.diagrams.net")
diagram = ET.SubElement(mx, "diagram", name="ERD Chen")
model = ET.SubElement(diagram, "mxGraphModel", page="1",
                      pageWidth="3000", pageHeight="2000",
                      grid="1", gridSize="10")
root = ET.SubElement(model, "root")
ET.SubElement(root, "mxCell", id="0")
ET.SubElement(root, "mxCell", id="1", parent="0")

counter = 2

def node(text, x, y, w, h, shape):
    global counter
    cid = str(counter)
    counter += 1
    cell = ET.SubElement(root, "mxCell", id=cid, value=text,
                         style=f"{shape};whiteSpace=wrap;html=1;"
                               "fillColor=#ffffff;strokeColor=#000000;"
                               "fontColor=#000000;fontSize=12;",
                         vertex="1", parent="1")
    ET.SubElement(cell, "mxGeometry", x=str(x), y=str(y),
                  width=str(w), height=str(h), **{"as": "geometry"})
    return cid

def edge(a, b, label=""):
    global counter
    cid = str(counter)
    counter += 1
    cell = ET.SubElement(root, "mxCell", id=cid, value=label,
                         style="edgeStyle=orthogonalEdgeStyle;"
                               "rounded=0;html=1;endArrow=none;"
                               "startArrow=none;strokeColor=#000000;",
                         edge="1", parent="1", source=a, target=b)
    ET.SubElement(cell, "mxGeometry", relative="1",
                  **{"as": "geometry"})

# Danh sach thuc the va thuoc tinh
data = {
    "VAI_TRO": ["PK ma_vai_tro", "ten_vai_tro"],
    "NGUOI_DUNG": ["PK ma_nguoi_dung", "FK ma_vai_tro",
                   "ho_ten", "email", "mat_khau", "so_dien_thoai"],
    "DANH_MUC": ["PK ma_danh_muc", "ten_danh_muc", "mo_ta"],
    "SAN_PHAM": ["PK ma_san_pham", "FK ma_danh_muc",
                 "ten_san_pham", "thuong_hieu", "gia_ban",
                 "so_luong", "mo_ta"],
    "GIO_HANG": ["PK ma_gio_hang", "FK ma_nguoi_dung", "ngay_tao"],
    "CT_GIO_HANG": ["PK ma_ct_gio_hang", "FK ma_gio_hang",
                    "FK ma_san_pham", "so_luong"],
    "DON_HANG": ["PK ma_don_hang", "FK ma_nguoi_dung",
                 "FK ma_khuyen_mai", "ngay_dat", "tong_tien",
                 "trang_thai"],
    "CT_DON_HANG": ["PK ma_ct_don_hang", "FK ma_don_hang",
                    "FK ma_san_pham", "so_luong", "don_gia"],
    "THANH_TOAN": ["PK ma_thanh_toan", "FK ma_don_hang",
                   "phuong_thuc", "so_tien", "trang_thai"],
    "KHUYEN_MAI": ["PK ma_khuyen_mai", "ma_code",
                   "ten_chuong_trinh", "gia_tri_giam"],
    "TON_KHO": ["PK ma_ton_kho", "FK ma_san_pham",
                "so_luong_ton"],
    "GIAO_DICH_KHO": ["PK ma_giao_dich", "FK ma_san_pham",
                      "FK ma_nguoi_dung", "loai_giao_dich",
                      "so_luong"],
    "DANH_GIA": ["PK ma_danh_gia", "FK ma_nguoi_dung",
                 "FK ma_san_pham", "so_sao", "noi_dung"],
    "CUOC_TRO_CHUYEN_AI": ["PK ma_cuoc_chat",
                           "FK ma_nguoi_dung", "thoi_gian"],
    "TIN_NHAN_AI": ["PK ma_tin_nhan", "FK ma_cuoc_chat",
                    "nguoi_gui", "noi_dung"],
    "YEU_CAU_HO_TRO": ["PK ma_yeu_cau", "FK ma_nguoi_dung",
                       "tieu_de", "noi_dung", "trang_thai"]
}

# Vi tri cac thuc the
positions = {
    "VAI_TRO": (100, 150),
    "NGUOI_DUNG": (500, 150),
    "DANH_MUC": (1050, 150),
    "SAN_PHAM": (1450, 150),
    "TON_KHO": (2150, 150),
    "GIO_HANG": (100, 700),
    "CT_GIO_HANG": (600, 700),
    "DON_HANG": (1100, 700),
    "CT_DON_HANG": (1650, 700),
    "THANH_TOAN": (2200, 700),
    "KHUYEN_MAI": (2650, 700),
    "CUOC_TRO_CHUYEN_AI": (100, 1250),
    "TIN_NHAN_AI": (650, 1250),
    "DANH_GIA": (1450, 1250),
    "GIAO_DICH_KHO": (2100, 1250),
    "YEU_CAU_HO_TRO": (2650, 1250)
}

entity_ids = {}

# Ve thuc the va thuoc tinh Chen
for name, attrs in data.items():
    x, y = positions[name]
    eid = node(name, x, y, 150, 55, "rounded=0")
    entity_ids[name] = eid

    for i, attr in enumerate(attrs):
        col = i % 3
        row = i // 3
        ax = x - 50 + col * 110
        ay = y - 100 - row * 55
        aid = node(attr, ax, ay, 100, 38, "ellipse")
        edge(eid, aid)

# Cac moi quan he va cardinality
relations = [
    ("VAI_TRO", "NGUOI_DUNG", "CO_VAI_TRO", "1 : N"),
    ("NGUOI_DUNG", "GIO_HANG", "SO_HUU", "1 : N"),
    ("GIO_HANG", "CT_GIO_HANG", "CHUA", "1 : N"),
    ("SAN_PHAM", "CT_GIO_HANG", "SAN_PHAM_TRONG_GIO", "1 : N"),
    ("NGUOI_DUNG", "DON_HANG", "DAT", "1 : N"),
    ("DON_HANG", "CT_DON_HANG", "GOM", "1 : N"),
    ("SAN_PHAM", "CT_DON_HANG", "CHI_TIET_SAN_PHAM", "1 : N"),
    ("DON_HANG", "THANH_TOAN", "CO_THANH_TOAN", "1 : N"),
    ("KHUYEN_MAI", "DON_HANG", "AP_DUNG", "1 : N"),
    ("DANH_MUC", "SAN_PHAM", "PHAN_LOAI", "1 : N"),
    ("SAN_PHAM", "TON_KHO", "CO_TON_KHO", "1 : 1"),
    ("SAN_PHAM", "GIAO_DICH_KHO", "PHAT_SINH", "1 : N"),
    ("NGUOI_DUNG", "GIAO_DICH_KHO", "THUC_HIEN", "1 : N"),
    ("NGUOI_DUNG", "CUOC_TRO_CHUYEN_AI", "MO_CUOC_CHAT", "1 : N"),
    ("CUOC_TRO_CHUYEN_AI", "TIN_NHAN_AI", "CO_TIN_NHAN", "1 : N"),
    ("NGUOI_DUNG", "DANH_GIA", "VIET", "1 : N"),
    ("SAN_PHAM", "DANH_GIA", "DUOC_DANH_GIA", "1 : N"),
    ("NGUOI_DUNG", "YEU_CAU_HO_TRO", "GUI_YEU_CAU", "1 : N")
]

for a, b, rel, cardinality in relations:
    x1, y1 = positions[a]
    x2, y2 = positions[b]
    x = (x1 + x2) // 2
    y = (y1 + y2) // 2
    rid = node(rel, x, y, 125, 60, "rhombus")
    edge(entity_ids[a], rid, cardinality)
    edge(rid, entity_ids[b], cardinality)

ET.indent(mx, space="  ")
ET.ElementTree(mx).write(
    "ERD_Nhom_111_Chen.drawio",
    encoding="utf-8",
    xml_declaration=True
)

print("Da tao xong ERD_Nhom_111_Chen.drawio")
