const STORAGE_BILLS_KEY = "taobao_payment_bills_v1";
const STORAGE_SEEDED_KEY = "taobao_payment_bills_seeded_v1";
const STORAGE_SHOPS_KEY = "taobao_payment_shops_v1";
const STORAGE_SHOPS_SEEDED_KEY = "taobao_payment_shops_seeded_v1";
const STORAGE_THEME_KEY = "taobao_payment_theme_v1";

const STATUS_META = {
  success: { label: "交易成功", pillClass: "status-success" },
  pending: { label: "待付款", pillClass: "status-pending" },
  refunded: { label: "已退款", pillClass: "status-refunded" },
};

const AVATAR_COLORS = [
  "#ff5000",
  "#1677ff",
  "#00b578",
  "#722ed1",
  "#eb2f96",
  "#fa8c16",
];

const rootEl = document.documentElement;
const themeToggleBtn = document.getElementById("theme-toggle");
const themeMetaEl = document.querySelector('meta[name="theme-color"]');
const modeBadgeEl = document.getElementById("mode-badge");
const networkBadgeEl = document.getElementById("network-badge");

const monthFilterEl = document.getElementById("month-filter");
const summaryTotalCountEl = document.getElementById("summary-total-count");
const summarySpendAmountEl = document.getElementById("summary-spend-amount");
const summaryPendingInfoEl = document.getElementById("summary-pending-info");
const summaryRefundInfoEl = document.getElementById("summary-refund-info");

const statusTabsEl = document.getElementById("status-tabs");
const searchInputEl = document.getElementById("search-input");
const filteredCountEl = document.getElementById("filtered-count");
const billsListEl = document.getElementById("bills-list");

const emptyStateEl = document.getElementById("empty-state");
const emptyTitleEl = document.getElementById("empty-title");
const emptyDescEl = document.getElementById("empty-desc");
const emptyAddBtn = document.getElementById("empty-add-btn");
const loadSampleBtn = document.getElementById("load-sample-btn");

const openShopsBtn = document.getElementById("open-shops-btn");
const openAddBtn = document.getElementById("open-add-btn");
const exportJsonBtn = document.getElementById("export-json-btn");
const importJsonBtn = document.getElementById("import-json-btn");
const importFileInput = document.getElementById("import-file-input");
const exportCsvBtn = document.getElementById("export-csv-btn");
const resetSampleBtn = document.getElementById("reset-sample-btn");
const installBtnEl = document.getElementById("install-btn");
const toastEl = document.getElementById("toast");

// 详情视图元素
const detailDialogEl = document.getElementById("detail-dialog");
const detailBackBtn = document.getElementById("detail-back-btn");
const detailPageTitleEl = document.getElementById("detail-page-title");
const detailMoreBtn = document.getElementById("detail-more-btn");
const detailMoreMenuEl = document.getElementById("detail-more-menu");
const detailInvoiceRowEl = document.getElementById("detail-invoice-row");
const detailShopTagEl = document.getElementById("detail-shop-tag");
const detailMerchantEl = document.getElementById("detail-merchant");
const detailVisitShopEl = document.getElementById("detail-visit-shop");
const detailThumbEl = document.getElementById("detail-thumb");
const detailThumbFallbackEl = document.getElementById("detail-thumb-fallback");
const detailThumbImgEl = document.getElementById("detail-thumb-img");
const detailItemTitleEl = document.getElementById("detail-item-title");
const detailItemSubEl = document.getElementById("detail-item-sub");
const detailReturnTagEl = document.getElementById("detail-return-tag");
const detailInlineActualEl = document.getElementById("detail-inline-actual");
const detailUnitPriceEl = document.getElementById("detail-unit-price");
const detailAftersaleRowEl = document.getElementById("detail-aftersale-row");
const detailAftersaleBtn = document.getElementById("detail-aftersale-btn");
const detailOriginalPriceEl = document.getElementById("detail-original-price");
const detailDiscountRowEl = document.getElementById("detail-discount-row");
const detailDiscountEl = document.getElementById("detail-discount");
const detailShippingRowEl = document.getElementById("detail-shipping-row");
const detailShippingEl = document.getElementById("detail-shipping");
const detailPayLabelEl = document.getElementById("detail-pay-label");
const detailSavedTagEl = document.getElementById("detail-saved-tag");
const detailActualPayEl = document.getElementById("detail-actual-pay");
const detailPriceDetailBtn = document.getElementById("detail-price-detail-btn");
const detailPayBadgeEl = document.getElementById("detail-pay-badge");
const detailPaymentMethodEl = document.getElementById("detail-payment-method");
const detailInfoToggleBtn = document.getElementById("detail-info-toggle");
const detailInfoCountEl = document.getElementById("detail-info-count");
const detailInfoExtraEl = document.getElementById("detail-info-extra");
const detailOrderNoEl = document.getElementById("detail-order-no");
const detailMerchantNoEl = document.getElementById("detail-merchant-no");
const detailTimeEl = document.getElementById("detail-time");
const detailNoteRowEl = document.getElementById("detail-note-row");
const detailNoteEl = document.getElementById("detail-note");
const copyOrderBtn = document.getElementById("copy-order-btn");
const copyMerchantNoBtn = document.getElementById("copy-merchant-no-btn");
const detailServiceBtn = document.getElementById("detail-service-btn");
const detailEditBtn = document.getElementById("detail-edit-btn");
const detailPendingTotalEl = document.getElementById("detail-pending-total");
const detailFooterTotalEl = document.getElementById("detail-footer-total");
const detailDeleteBtn = document.getElementById("detail-delete-btn");
const detailCopySummaryBtn = document.getElementById("detail-copy-summary-btn");
const detailStatusActionBtn = document.getElementById("detail-status-action-btn");

// 表单弹窗元素
const billDialogEl = document.getElementById("bill-dialog");
const dialogTitleEl = document.getElementById("dialog-title");
const billFormEl = document.getElementById("bill-form");
const closeDialogBtn = document.getElementById("close-dialog-btn");
const cancelDialogBtn = document.getElementById("cancel-dialog-btn");
const billIdInput = document.getElementById("bill-id-input");
const billShopProductSelect = document.getElementById("bill-shop-product-select");
const billMerchantInput = document.getElementById("bill-merchant-input");
const billTitleInput = document.getElementById("bill-title-input");
const billImageFallbackEl = document.getElementById("bill-image-fallback");
const billImagePreviewImgEl = document.getElementById("bill-image-preview-img");
const billChooseImageBtn = document.getElementById("bill-choose-image-btn");
const billClearImageBtn = document.getElementById("bill-clear-image-btn");
const billImageFileInput = document.getElementById("bill-image-file-input");
const billImageUrlInput = document.getElementById("bill-image-url-input");
const billAmountInput = document.getElementById("bill-amount-input");
const billStatusInput = document.getElementById("bill-status-input");
const billOriginalInput = document.getElementById("bill-original-input");
const billDiscountInput = document.getElementById("bill-discount-input");
const billShippingInput = document.getElementById("bill-shipping-input");
const billMethodInput = document.getElementById("bill-method-input");
const billTimeInput = document.getElementById("bill-time-input");
const billPayeeFullInput = document.getElementById("bill-payee-full-input");
const billOrderNoInput = document.getElementById("bill-order-no-input");
const billMerchantNoInput = document.getElementById("bill-merchant-no-input");
const billNoteInput = document.getElementById("bill-note-input");

// 店铺管理与商品管理元素
const shopDialogEl = document.getElementById("shop-dialog");
const shopBackBtn = document.getElementById("shop-back-btn");
const openAddShopBtn = document.getElementById("open-add-shop-btn");
const emptyAddShopBtn = document.getElementById("empty-add-shop-btn");
const shopsListEl = document.getElementById("shops-list");
const shopsEmptyEl = document.getElementById("shops-empty");

const shopFormDialogEl = document.getElementById("shop-form-dialog");
const shopFormTitleEl = document.getElementById("shop-form-title");
const shopFormEl = document.getElementById("shop-form");
const closeShopFormBtn = document.getElementById("close-shop-form-btn");
const cancelShopFormBtn = document.getElementById("cancel-shop-form-btn");
const shopIdInput = document.getElementById("shop-id-input");
const shopNameInput = document.getElementById("shop-name-input");
const shopTagInput = document.getElementById("shop-tag-input");
const shopPayeeInput = document.getElementById("shop-payee-input");

const productFormDialogEl = document.getElementById("product-form-dialog");
const productFormTitleEl = document.getElementById("product-form-title");
const productFormEl = document.getElementById("product-form");
const closeProductFormBtn = document.getElementById("close-product-form-btn");
const cancelProductFormBtn = document.getElementById("cancel-product-form-btn");
const productShopIdInput = document.getElementById("product-shop-id-input");
const productIdInput = document.getElementById("product-id-input");
const productTitleInput = document.getElementById("product-title-input");
const productPriceInput = document.getElementById("product-price-input");
const productSpecInput = document.getElementById("product-spec-input");
const productImageFallbackEl = document.getElementById("product-image-fallback");
const productImagePreviewImgEl = document.getElementById("product-image-preview-img");
const productChooseImageBtn = document.getElementById("product-choose-image-btn");
const productClearImageBtn = document.getElementById("product-clear-image-btn");
const productImageFileInput = document.getElementById("product-image-file-input");
const productImageUrlInput = document.getElementById("product-image-url-input");

let bills = [];
let shops = [];
let activeStatus = "all";
let selectedMonth = "all";
let searchQuery = "";
let activeDetailId = null;
let pendingFormImage = "";
let pendingProductImage = "";
let detailInfoExpanded = true;
let deferredPrompt = null;
let toastTimer = null;

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.add("hidden");
  }, 2200);
}

function pad2(n) {
  return String(n).padStart(2, "0");
}

function toDatetimeLocalValue(date = new Date()) {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(
    date.getDate()
  )}T${pad2(date.getHours())}:${pad2(date.getMinutes())}`;
}

function formatTradeTime(isoOrLocal) {
  const normalized = String(isoOrLocal || "").replace(" ", "T");
  const date = new Date(normalized);
  if (Number.isNaN(date.getTime())) return String(isoOrLocal || "-");
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(
    date.getDate()
  )} ${pad2(date.getHours())}:${pad2(date.getMinutes())}:${pad2(
    date.getSeconds()
  )}`;
}

function formatShortTime(isoOrLocal) {
  const normalized = String(isoOrLocal || "").replace(" ", "T");
  const date = new Date(normalized);
  if (Number.isNaN(date.getTime())) return "";
  return `${pad2(date.getMonth() + 1)}-${pad2(date.getDate())} ${pad2(
    date.getHours()
  )}:${pad2(date.getMinutes())}`;
}

function getMonthKey(isoOrLocal) {
  const full = formatTradeTime(isoOrLocal);
  return /^\d{4}-\d{2}/.test(full) ? full.slice(0, 7) : "";
}

function formatMoney(amount) {
  const num = Number(amount) || 0;
  return `¥${num.toLocaleString("zh-CN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function formatPlainMoney(amount) {
  return (Number(amount) || 0).toFixed(2);
}

function pickAvatarColor(name) {
  const str = String(name || "淘");
  let hash = 0;
  for (let i = 0; i < str.length; i += 1) {
    hash = (hash * 31 + str.charCodeAt(i)) % 997;
  }
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

function generateOrderNo() {
  const now = new Date();
  const prefix = `${now.getFullYear()}${pad2(now.getMonth() + 1)}${pad2(
    now.getDate()
  )}${pad2(now.getHours())}${pad2(now.getMinutes())}`;
  let tail = "";
  for (let i = 0; i < 10; i += 1) {
    tail += Math.floor(Math.random() * 10);
  }
  return `${prefix}${tail}`;
}

function generateMerchantOrderNo() {
  const ts = Date.now().toString().slice(-8);
  const rand = Math.floor(100000 + Math.random() * 900000);
  return `TB${ts}${rand}`;
}

function applyTheme(theme) {
  const isDark = theme === "dark";
  rootEl.setAttribute("data-theme", isDark ? "dark" : "light");
  themeToggleBtn.textContent = isDark ? "☀️" : "🌙";
  if (themeMetaEl) {
    themeMetaEl.setAttribute("content", isDark ? "#1b1d21" : "#ffffff");
  }
  localStorage.setItem(STORAGE_THEME_KEY, isDark ? "dark" : "light");
}

function initTheme() {
  const saved = localStorage.getItem(STORAGE_THEME_KEY);
  applyTheme(saved === "dark" ? "dark" : "light");
  themeToggleBtn.addEventListener("click", () => {
    const current = rootEl.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
  });
}

function updateEnvironmentBadges() {
  const isStandalone =
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;

  modeBadgeEl.textContent = isStandalone ? "桌面程序" : "浏览器";
  modeBadgeEl.className = `mini-badge ${
    isStandalone ? "is-standalone" : ""
  }`.trim();

  if (navigator.onLine) {
    networkBadgeEl.textContent = "在线";
    networkBadgeEl.className = "mini-badge is-online";
  } else {
    networkBadgeEl.textContent = "离线";
    networkBadgeEl.className = "mini-badge is-offline";
  }
}

function isSafeImageSrc(value) {
  const src = String(value || "").trim();
  if (!src) return false;
  return (
    src.startsWith("data:image/") ||
    src.startsWith("https://") ||
    src.startsWith("http://")
  );
}

function compressImageFile(file) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith("image/")) {
      reject(new Error("请选择图片文件"));
      return;
    }
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      try {
        const maxSide = 240;
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("浏览器不支持图片处理"));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL("image/jpeg", 0.8);
        resolve(dataUrl);
      } catch (err) {
        reject(err);
      } finally {
        URL.revokeObjectURL(objectUrl);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("图片读取失败"));
    };
    img.src = objectUrl;
  });
}

function sanitizeBill(raw) {
  if (!raw || typeof raw !== "object") return null;
  const merchant = String(raw.merchant || "").trim();
  const title = String(raw.title || "").trim();
  const amount = Number(raw.amount);
  if (!merchant || !title || Number.isNaN(amount) || amount < 0) {
    return null;
  }

  const roundedAmount = Math.round(amount * 100) / 100;
  const discount = Math.max(0, Math.round((Number(raw.discount) || 0) * 100) / 100);
  const shipping = Math.max(0, Math.round((Number(raw.shipping) || 0) * 100) / 100);
  const rawOriginal = Number(raw.originalPrice);
  const originalPrice =
    !Number.isNaN(rawOriginal) && rawOriginal > 0
      ? Math.round(rawOriginal * 100) / 100
      : Math.round(Math.max(0, roundedAmount + discount - shipping) * 100) / 100;

  const status = ["success", "pending", "refunded"].includes(raw.status)
    ? raw.status
    : "success";

  const tradeTime = raw.tradeTime
    ? String(raw.tradeTime).trim()
    : toDatetimeLocalValue();

  return {
    id: String(raw.id || `${Date.now()}-${Math.random().toString(16).slice(2, 8)}`),
    merchant,
    title,
    amount: roundedAmount,
    originalPrice,
    discount,
    shipping,
    status,
    paymentMethod: String(raw.paymentMethod || "花呗").trim() || "花呗",
    category: String(raw.category || "淘宝购物").trim() || "淘宝购物",
    payeeFull: String(raw.payeeFull || merchant).trim() || merchant,
    tradeTime,
    orderNo: String(raw.orderNo || "").trim() || generateOrderNo(),
    merchantOrderNo:
      String(raw.merchantOrderNo || "").trim() || generateMerchantOrderNo(),
    itemImage: isSafeImageSrc(raw.itemImage) ? String(raw.itemImage).trim() : "",
    note: String(raw.note || "").trim(),
  };
}

function createSampleBills() {
  const now = Date.now();
  const t1 = toDatetimeLocalValue(new Date(now - 2 * 3600 * 1000));
  const t2 = toDatetimeLocalValue(new Date(now - 26 * 3600 * 1000));
  const t3 = toDatetimeLocalValue(new Date(now - 5 * 86400 * 1000));

  return [
    {
      merchant: "天猫超市",
      title: "维达抽纸整箱24包 + 蓝月亮洗衣液组合装",
      amount: 89.9,
      originalPrice: 119.9,
      discount: 30.0,
      shipping: 0,
      status: "success",
      paymentMethod: "余额宝",
      category: "日用百货",
      payeeFull: "浙江天猫技术有限公司（天猫超市）",
      tradeTime: t1,
      orderNo: "2026122122001489321456",
      merchantOrderNo: "TB4192837465012",
      note: "88VIP 95折叠加消费券优惠",
    },
    {
      merchant: "Apple Store 官方旗舰店",
      title: "Apple AirPods Pro (第二代) USB-C 无线耳机",
      amount: 1699.0,
      originalPrice: 1899.0,
      discount: 200.0,
      shipping: 0,
      status: "pending",
      paymentMethod: "花呗（3期免息）",
      category: "服饰数码",
      payeeFull: "苹果电脑贸易（上海）有限公司",
      tradeTime: t2,
      orderNo: "2026122022001933847201",
      merchantOrderNo: "TB4192811029384",
      note: "待付款订单，支持点击详情页直接确认付款",
    },
    {
      merchant: "优衣库官方旗舰店",
      title: "男装/女装 摇粒绒拉链开衫外套 深藏青 L码",
      amount: 149.0,
      originalPrice: 199.0,
      discount: 50.0,
      shipping: 0,
      status: "refunded",
      paymentMethod: "招商银行储蓄卡(8848)",
      category: "服饰数码",
      payeeFull: "迅销（中国）商贸有限公司",
      tradeTime: t3,
      orderNo: "2026121622001102948573",
      merchantOrderNo: "TB4191029384756",
      note: "尺码偏大已退货，款项原路退回银行卡",
    },
  ]
    .map(sanitizeBill)
    .filter(Boolean);
}

function loadBills() {
  try {
    const raw = localStorage.getItem(STORAGE_BILLS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.map(sanitizeBill).filter(Boolean);
      }
    }
    if (!localStorage.getItem(STORAGE_SEEDED_KEY)) {
      const seeded = createSampleBills();
      localStorage.setItem(STORAGE_SEEDED_KEY, "1");
      localStorage.setItem(STORAGE_BILLS_KEY, JSON.stringify(seeded));
      return seeded;
    }
    return [];
  } catch {
    return [];
  }
}

function saveBills() {
  try {
    localStorage.setItem(STORAGE_SEEDED_KEY, "1");
    localStorage.setItem(STORAGE_BILLS_KEY, JSON.stringify(bills));
    return true;
  } catch {
    showToast("本地存储空间不足，请精简账单或使用图片链接");
    return false;
  }
}

function sanitizeProduct(raw) {
  if (!raw || typeof raw !== "object") return null;
  const title = String(raw.title || "").trim();
  const price = Number(raw.price);
  if (!title || Number.isNaN(price) || price < 0) return null;
  return {
    id: String(raw.id || `prod-${Date.now()}-${Math.random().toString(16).slice(2, 7)}`),
    title,
    price: Math.round(price * 100) / 100,
    spec: String(raw.spec || "").trim(),
    image: isSafeImageSrc(raw.image) ? String(raw.image).trim() : "",
  };
}

function sanitizeShop(raw) {
  if (!raw || typeof raw !== "object") return null;
  const name = String(raw.name || "").trim();
  if (!name) return null;
  const tag = raw.tag === "天猫" ? "天猫" : "淘宝";
  const products = Array.isArray(raw.products)
    ? raw.products.map(sanitizeProduct).filter(Boolean)
    : [];
  return {
    id: String(raw.id || `shop-${Date.now()}-${Math.random().toString(16).slice(2, 7)}`),
    name,
    tag,
    payeeFull: String(raw.payeeFull || name).trim() || name,
    products,
  };
}

function createSampleShops() {
  return [
    {
      id: "shop-tmall-market",
      name: "天猫超市",
      tag: "天猫",
      payeeFull: "浙江天猫技术有限公司（天猫超市）",
      products: [
        {
          id: "prod-vinda",
          title: "维达抽纸整箱24包 + 蓝月亮洗衣液组合装",
          price: 119.9,
          spec: "88VIP 95折日常囤货装",
          image: "",
        },
      ],
    },
    {
      id: "shop-apple-store",
      name: "Apple Store 官方旗舰店",
      tag: "天猫",
      payeeFull: "苹果电脑贸易（上海）有限公司",
      products: [
        {
          id: "prod-airpods",
          title: "Apple AirPods Pro (第二代) USB-C 无线耳机",
          price: 1899.0,
          spec: "官方标配 · 支持花呗分期",
          image: "",
        },
      ],
    },
  ]
    .map(sanitizeShop)
    .filter(Boolean);
}

function loadShops() {
  try {
    const raw = localStorage.getItem(STORAGE_SHOPS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.map(sanitizeShop).filter(Boolean);
      }
    }
    if (!localStorage.getItem(STORAGE_SHOPS_SEEDED_KEY)) {
      const seeded = createSampleShops();
      localStorage.setItem(STORAGE_SHOPS_SEEDED_KEY, "1");
      localStorage.setItem(STORAGE_SHOPS_KEY, JSON.stringify(seeded));
      return seeded;
    }
    return [];
  } catch {
    return [];
  }
}

function saveShops() {
  try {
    localStorage.setItem(STORAGE_SHOPS_SEEDED_KEY, "1");
    localStorage.setItem(STORAGE_SHOPS_KEY, JSON.stringify(shops));
    return true;
  } catch {
    showToast("本地存储空间不足，请精简图片大小或使用图片链接");
    return false;
  }
}

function updateMonthOptions() {
  const prev = selectedMonth;
  const months = Array.from(
    new Set(bills.map((b) => getMonthKey(b.tradeTime)).filter(Boolean))
  ).sort((a, b) => b.localeCompare(a));

  monthFilterEl.innerHTML = "";
  const allOpt = document.createElement("option");
  allOpt.value = "all";
  allOpt.textContent = "全部月份";
  monthFilterEl.appendChild(allOpt);

  months.forEach((ym) => {
    const opt = document.createElement("option");
    opt.value = ym;
    opt.textContent = `${ym.slice(0, 4)}年${ym.slice(5, 7)}月`;
    monthFilterEl.appendChild(opt);
  });

  selectedMonth = prev === "all" || months.includes(prev) ? prev : "all";
  monthFilterEl.value = selectedMonth;
}

function renderSummaryAndTabs(monthScopedBills) {
  let successAmount = 0;
  let successCount = 0;
  let pendingAmount = 0;
  let pendingCount = 0;
  let refundAmount = 0;
  let refundCount = 0;

  monthScopedBills.forEach((bill) => {
    if (bill.status === "success") {
      successAmount += bill.amount;
      successCount += 1;
    } else if (bill.status === "pending") {
      pendingAmount += bill.amount;
      pendingCount += 1;
    } else if (bill.status === "refunded") {
      refundAmount += bill.amount;
      refundCount += 1;
    }
  });

  summaryTotalCountEl.textContent = `共 ${monthScopedBills.length} 笔账单`;
  summarySpendAmountEl.textContent = `-${formatMoney(successAmount)}`;
  summaryPendingInfoEl.textContent = `${formatMoney(pendingAmount)} · ${pendingCount} 笔`;
  summaryRefundInfoEl.textContent = `+${formatMoney(refundAmount)} · ${refundCount} 笔`;

  const counts = {
    all: monthScopedBills.length,
    success: successCount,
    pending: pendingCount,
    refunded: refundCount,
  };
  Object.entries(counts).forEach(([key, val]) => {
    const el = statusTabsEl.querySelector(`[data-count-for="${key}"]`);
    if (el) el.textContent = String(val);
  });
}

function renderBills() {
  updateMonthOptions();

  const monthScoped = bills.filter((bill) => {
    if (selectedMonth === "all") return true;
    return getMonthKey(bill.tradeTime) === selectedMonth;
  });

  renderSummaryAndTabs(monthScoped);

  const keyword = searchQuery.trim().toLowerCase();
  const filtered = monthScoped
    .filter((bill) => {
      if (activeStatus !== "all" && bill.status !== activeStatus) return false;
      if (keyword) {
        const hay = `${bill.merchant} ${bill.title} ${bill.orderNo} ${bill.merchantOrderNo} ${bill.paymentMethod} ${bill.category} ${bill.note}`.toLowerCase();
        if (!hay.includes(keyword)) return false;
      }
      return true;
    })
    .sort((a, b) => b.tradeTime.localeCompare(a.tradeTime));

  billsListEl.innerHTML = "";
  filteredCountEl.textContent =
    filtered.length > 0
      ? `共 ${filtered.length} 笔 · 点击查看详情`
      : "暂无匹配账单";

  if (filtered.length === 0) {
    emptyStateEl.classList.remove("hidden");
    if (bills.length === 0) {
      emptyTitleEl.textContent = "暂无付款账单";
      emptyDescEl.textContent =
        "点击右上角“+ 记一笔”添加付款账单，或恢复示例账单体验详情页。";
      loadSampleBtn.classList.remove("hidden");
    } else {
      emptyTitleEl.textContent = "没有符合筛选条件的账单";
      emptyDescEl.textContent = "请尝试切换交易状态、月份或清空搜索词。";
      loadSampleBtn.classList.add("hidden");
    }
    return;
  }

  emptyStateEl.classList.add("hidden");

  filtered.forEach((bill) => {
    const statusInfo = STATUS_META[bill.status] || STATUS_META.success;
    const li = document.createElement("li");
    li.className = "card bill-row-card";
    li.tabIndex = 0;
    li.setAttribute("role", "button");
    li.setAttribute("aria-label", `查看 ${bill.merchant} 账单详情`);
    li.addEventListener("click", () => openDetailDialog(bill.id));
    li.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openDetailDialog(bill.id);
      }
    });

    const avatar = document.createElement("div");
    avatar.className = "shop-avatar";
    const avatarBg = pickAvatarColor(bill.merchant);
    avatar.style.backgroundColor = avatarBg;
    if (bill.itemImage) {
      avatar.classList.add("has-image");
      const thumbImg = document.createElement("img");
      thumbImg.src = bill.itemImage;
      thumbImg.alt = bill.title;
      thumbImg.onerror = () => {
        avatar.classList.remove("has-image");
        avatar.style.backgroundColor = avatarBg;
        avatar.textContent = bill.merchant.slice(0, 1);
      };
      avatar.appendChild(thumbImg);
    } else {
      avatar.textContent = bill.merchant.slice(0, 1);
    }

    const main = document.createElement("div");
    main.className = "bill-row-main";

    const top = document.createElement("div");
    top.className = "bill-row-top";

    const merchantEl = document.createElement("p");
    merchantEl.className = "bill-merchant";
    merchantEl.textContent = bill.merchant;

    const amountEl = document.createElement("p");
    amountEl.className = "bill-row-amount";
    if (bill.status === "refunded") {
      amountEl.classList.add("amount-refund");
      amountEl.textContent = `+${formatPlainMoney(bill.amount)}`;
    } else {
      if (bill.status === "pending") amountEl.classList.add("amount-pending");
      amountEl.textContent = `-${formatPlainMoney(bill.amount)}`;
    }

    top.appendChild(merchantEl);
    top.appendChild(amountEl);

    const descEl = document.createElement("p");
    descEl.className = "bill-item-desc";
    descEl.textContent = bill.title;

    const bottom = document.createElement("div");
    bottom.className = "bill-row-bottom";

    const tags = document.createElement("div");
    tags.className = "bill-row-tags";

    const statusPill = document.createElement("span");
    statusPill.className = `status-pill ${statusInfo.pillClass}`;
    statusPill.textContent = statusInfo.label;

    const methodSpan = document.createElement("span");
    methodSpan.textContent = `${bill.paymentMethod} · ${formatShortTime(
      bill.tradeTime
    )}`;

    tags.appendChild(statusPill);
    tags.appendChild(methodSpan);

    bottom.appendChild(tags);

    main.appendChild(top);
    main.appendChild(descEl);
    main.appendChild(bottom);

    li.appendChild(avatar);
    li.appendChild(main);
    billsListEl.appendChild(li);
  });
}

function closeMoreMenu() {
  detailMoreMenuEl.classList.add("hidden");
  detailMoreBtn.setAttribute("aria-expanded", "false");
}

function updatePayBadge(method) {
  const text = String(method || "");
  detailPayBadgeEl.className = "tb-pay-badge";
  if (text.includes("微信")) {
    detailPayBadgeEl.classList.add("is-wechat");
    detailPayBadgeEl.textContent = "微";
  } else if (text.includes("卡")) {
    detailPayBadgeEl.classList.add("is-card");
    detailPayBadgeEl.textContent = "卡";
  } else {
    detailPayBadgeEl.textContent = "支";
  }
}

function syncInfoCollapseUI(itemCount) {
  detailInfoExtraEl.classList.toggle("hidden", !detailInfoExpanded);
  detailInfoCountEl.textContent = `共${itemCount}项 ${detailInfoExpanded ? "∧" : "∨"}`;
}

function openDetailDialog(billId) {
  const bill = bills.find((item) => item.id === billId);
  if (!bill) return;
  activeDetailId = bill.id;
  closeMoreMenu();

  const statusMeta = STATUS_META[bill.status] || STATUS_META.success;
  detailPageTitleEl.textContent = statusMeta.label;
  detailInvoiceRowEl.classList.toggle("hidden", bill.status !== "success");
  detailVisitShopEl.classList.toggle("hidden", bill.status !== "success");
  detailAftersaleRowEl.classList.toggle("hidden", bill.status !== "success");

  const avatarColor = pickAvatarColor(bill.merchant);
  const matchedShop = shops.find((s) => s.name === bill.merchant);
  detailShopTagEl.textContent = matchedShop ? matchedShop.tag : "淘宝";
  detailMerchantEl.textContent = bill.merchant;

  detailThumbEl.style.background = `linear-gradient(135deg, ${avatarColor}, #1f2937)`;
  detailThumbFallbackEl.textContent = bill.merchant.slice(0, 1);
  if (bill.itemImage) {
    detailThumbImgEl.src = bill.itemImage;
    detailThumbImgEl.classList.remove("hidden");
    detailThumbFallbackEl.classList.add("hidden");
    detailThumbImgEl.onerror = () => {
      detailThumbImgEl.classList.add("hidden");
      detailThumbFallbackEl.classList.remove("hidden");
    };
  } else {
    detailThumbImgEl.removeAttribute("src");
    detailThumbImgEl.classList.add("hidden");
    detailThumbFallbackEl.classList.remove("hidden");
  }

  detailItemTitleEl.textContent = bill.title;
  detailItemSubEl.textContent = bill.note || bill.paymentMethod;
  detailItemSubEl.classList.toggle("hidden", !detailItemSubEl.textContent);
  detailReturnTagEl.textContent =
    bill.status === "refunded" ? "已退货退款 ›" : "7天无理由退货 ›";
  detailInlineActualEl.textContent = formatMoney(bill.amount);
  detailUnitPriceEl.textContent = formatMoney(bill.originalPrice);

  detailOriginalPriceEl.textContent = formatMoney(bill.originalPrice);
  detailDiscountRowEl.classList.toggle("hidden", !(bill.discount > 0));
  detailDiscountEl.textContent = `-${formatMoney(bill.discount)} ›`;
  detailShippingRowEl.classList.toggle("hidden", !(bill.shipping > 0));
  detailShippingEl.textContent = formatMoney(bill.shipping);

  detailPayLabelEl.textContent = bill.status === "pending" ? "需付款" : "实付款";
  detailSavedTagEl.classList.toggle("hidden", !(bill.discount > 0));
  detailSavedTagEl.textContent = `共减${formatMoney(bill.discount)}`;
  detailActualPayEl.textContent = formatMoney(bill.amount);

  updatePayBadge(bill.paymentMethod);
  detailPaymentMethodEl.textContent = bill.paymentMethod;

  detailOrderNoEl.textContent = bill.orderNo;
  detailMerchantNoEl.textContent = bill.merchantOrderNo;
  detailTimeEl.textContent = formatTradeTime(bill.tradeTime);
  const hasNote = Boolean(bill.note);
  detailNoteRowEl.classList.toggle("hidden", !hasNote);
  detailNoteEl.textContent = bill.note || "-";
  syncInfoCollapseUI(hasNote ? 3 : 2);

  if (bill.status === "pending") {
    detailPendingTotalEl.classList.remove("hidden");
    detailFooterTotalEl.textContent = formatMoney(bill.amount);
    detailCopySummaryBtn.classList.add("hidden");
    detailDeleteBtn.classList.add("hidden");
    detailStatusActionBtn.className = "tb-footer-orange";
    detailStatusActionBtn.textContent = "继续付款";
  } else if (bill.status === "success") {
    detailPendingTotalEl.classList.add("hidden");
    detailDeleteBtn.classList.add("hidden");
    detailCopySummaryBtn.classList.remove("hidden");
    detailStatusActionBtn.className = "tb-footer-ghost";
    detailStatusActionBtn.textContent = "标记退款";
  } else {
    detailPendingTotalEl.classList.add("hidden");
    detailDeleteBtn.classList.remove("hidden");
    detailCopySummaryBtn.classList.remove("hidden");
    detailStatusActionBtn.className = "tb-footer-orange";
    detailStatusActionBtn.textContent = "恢复交易成功";
  }

  if (!detailDialogEl.open) {
    if (typeof detailDialogEl.showModal === "function") {
      detailDialogEl.showModal();
    } else {
      detailDialogEl.setAttribute("open", "");
    }
  }
}

function closeDetailDialog() {
  activeDetailId = null;
  closeMoreMenu();
  if (typeof detailDialogEl.close === "function" && detailDialogEl.open) {
    detailDialogEl.close();
  } else {
    detailDialogEl.removeAttribute("open");
  }
}

function updateFormImagePreview(src) {
  const safe = isSafeImageSrc(src) ? String(src).trim() : "";
  if (safe) {
    billImagePreviewImgEl.src = safe;
    billImagePreviewImgEl.classList.remove("hidden");
    billImageFallbackEl.classList.add("hidden");
    billImagePreviewImgEl.onerror = () => {
      billImagePreviewImgEl.classList.add("hidden");
      billImageFallbackEl.classList.remove("hidden");
    };
  } else {
    billImagePreviewImgEl.removeAttribute("src");
    billImagePreviewImgEl.classList.add("hidden");
    billImageFallbackEl.classList.remove("hidden");
  }
}

function populateBillProductSelect() {
  billShopProductSelect.innerHTML = "";
  const defaultOpt = document.createElement("option");
  defaultOpt.value = "";
  defaultOpt.textContent = "手动填写或从店铺商品选择...";
  billShopProductSelect.appendChild(defaultOpt);

  shops.forEach((shop) => {
    if (!shop.products.length) return;
    const group = document.createElement("optgroup");
    group.label = `${shop.tag} · ${shop.name}`;
    shop.products.forEach((prod) => {
      const opt = document.createElement("option");
      opt.value = `${shop.id}::${prod.id}`;
      opt.textContent = `${prod.title} (${formatMoney(prod.price)})`;
      group.appendChild(opt);
    });
    billShopProductSelect.appendChild(group);
  });
}

function applyShopProductToBillForm(shop, prod) {
  billMerchantInput.value = shop.name;
  billTitleInput.value = prod.title;
  billAmountInput.value = String(prod.price);
  billOriginalInput.value = String(prod.price);
  billPayeeFullInput.value = shop.payeeFull || shop.name;
  if (prod.spec) billNoteInput.value = prod.spec;
  pendingFormImage = prod.image || "";
  billImageUrlInput.value =
    pendingFormImage && !pendingFormImage.startsWith("data:image/")
      ? pendingFormImage
      : "";
  updateFormImagePreview(pendingFormImage);
}

function openBillDialog(bill = null, preset = null) {
  populateBillProductSelect();
  billShopProductSelect.value = "";
  if (bill) {
    dialogTitleEl.textContent = "编辑付款账单";
    billIdInput.value = bill.id;
    billMerchantInput.value = bill.merchant;
    billTitleInput.value = bill.title;
    pendingFormImage = bill.itemImage || "";
    billImageUrlInput.value =
      pendingFormImage && !pendingFormImage.startsWith("data:image/")
        ? pendingFormImage
        : "";
    updateFormImagePreview(pendingFormImage);
    billAmountInput.value = String(bill.amount);
    billStatusInput.value = bill.status;
    billOriginalInput.value = String(bill.originalPrice);
    billDiscountInput.value = bill.discount > 0 ? String(bill.discount) : "";
    billShippingInput.value = bill.shipping > 0 ? String(bill.shipping) : "";
    billMethodInput.value = bill.paymentMethod;
    billTimeInput.value = bill.tradeTime.slice(0, 16);
    billPayeeFullInput.value = bill.payeeFull;
    billOrderNoInput.value = bill.orderNo;
    billMerchantNoInput.value = bill.merchantOrderNo;
    billNoteInput.value = bill.note;
  } else {
    dialogTitleEl.textContent = "记一笔付款";
    billIdInput.value = "";
    billFormEl.reset();
    pendingFormImage = "";
    billImageUrlInput.value = "";
    updateFormImagePreview("");
    billStatusInput.value = "success";
    billMethodInput.value = "花呗";
    billTimeInput.value = toDatetimeLocalValue();
    if (preset && preset.shop && preset.product) {
      billShopProductSelect.value = `${preset.shop.id}::${preset.product.id}`;
      applyShopProductToBillForm(preset.shop, preset.product);
    }
  }

  if (typeof billDialogEl.showModal === "function") {
    billDialogEl.showModal();
  } else {
    billDialogEl.setAttribute("open", "");
  }
}

function renderShopsList() {
  shopsListEl.innerHTML = "";
  shopsEmptyEl.classList.toggle("hidden", shops.length > 0);

  shops.forEach((shop) => {
    const card = document.createElement("section");
    card.className = "card shop-card";

    const head = document.createElement("div");
    head.className = "shop-card-head";

    const left = document.createElement("div");
    const titleRow = document.createElement("div");
    titleRow.className = "shop-card-title";

    const tag = document.createElement("span");
    tag.className = "tb-brand-tag";
    tag.textContent = shop.tag;

    const nameEl = document.createElement("h3");
    nameEl.textContent = shop.name;

    titleRow.appendChild(tag);
    titleRow.appendChild(nameEl);

    const subEl = document.createElement("p");
    subEl.className = "shop-card-sub";
    subEl.textContent = `${shop.products.length} 件商品 · ${shop.payeeFull}`;

    left.appendChild(titleRow);
    left.appendChild(subEl);

    const actions = document.createElement("div");
    actions.className = "shop-card-actions";

    const addProdBtn = document.createElement("button");
    addProdBtn.type = "button";
    addProdBtn.className = "mini-action-btn mini-action-orange";
    addProdBtn.textContent = "+ 商品";
    addProdBtn.addEventListener("click", () => openProductFormDialog(shop.id, null));

    const editShopBtn = document.createElement("button");
    editShopBtn.type = "button";
    editShopBtn.className = "mini-action-btn";
    editShopBtn.textContent = "编辑";
    editShopBtn.addEventListener("click", () => openShopFormDialog(shop));

    const delShopBtn = document.createElement("button");
    delShopBtn.type = "button";
    delShopBtn.className = "mini-action-btn mini-action-danger";
    delShopBtn.textContent = "删除";
    delShopBtn.addEventListener("click", () => {
      if (!window.confirm(`确定删除店铺“${shop.name}”及其下全部商品吗？`)) return;
      shops = shops.filter((s) => s.id !== shop.id);
      saveShops();
      renderShopsList();
      populateBillProductSelect();
      showToast("店铺已删除");
    });

    actions.appendChild(addProdBtn);
    actions.appendChild(editShopBtn);
    actions.appendChild(delShopBtn);

    head.appendChild(left);
    head.appendChild(actions);
    card.appendChild(head);

    const prodList = document.createElement("div");
    prodList.className = "shop-products-list";

    if (shop.products.length === 0) {
      const emptyP = document.createElement("p");
      emptyP.className = "shop-no-products";
      emptyP.textContent = "暂无商品，点击右上角“+ 商品”添加";
      prodList.appendChild(emptyP);
    } else {
      shop.products.forEach((prod) => {
        const row = document.createElement("div");
        row.className = "shop-product-row";

        const thumb = document.createElement("div");
        thumb.className = "shop-product-thumb";
        const bg = pickAvatarColor(shop.name);
        thumb.style.backgroundColor = bg;
        if (prod.image) {
          const img = document.createElement("img");
          img.src = prod.image;
          img.alt = prod.title;
          img.onerror = () => {
            thumb.textContent = prod.title.slice(0, 1);
          };
          thumb.appendChild(img);
        } else {
          thumb.textContent = prod.title.slice(0, 1);
        }

        const info = document.createElement("div");
        info.className = "shop-product-info";

        const titleP = document.createElement("p");
        titleP.className = "shop-product-title";
        titleP.textContent = prod.title;

        const metaP = document.createElement("p");
        metaP.className = "shop-product-meta";
        const priceSpan = document.createElement("span");
        priceSpan.className = "shop-product-price";
        priceSpan.textContent = formatMoney(prod.price);
        metaP.appendChild(priceSpan);
        if (prod.spec) {
          metaP.appendChild(document.createTextNode(prod.spec));
        }

        info.appendChild(titleP);
        info.appendChild(metaP);

        const rowActions = document.createElement("div");
        rowActions.className = "shop-product-actions";

        const billBtn = document.createElement("button");
        billBtn.type = "button";
        billBtn.className = "mini-action-btn mini-action-orange";
        billBtn.textContent = "去记账";
        billBtn.addEventListener("click", () => {
          closeShopDialog();
          openBillDialog(null, { shop, product: prod });
        });

        const editBtn = document.createElement("button");
        editBtn.type = "button";
        editBtn.className = "mini-action-btn";
        editBtn.textContent = "编辑";
        editBtn.addEventListener("click", () => openProductFormDialog(shop.id, prod));

        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "mini-action-btn mini-action-danger";
        delBtn.textContent = "删";
        delBtn.addEventListener("click", () => {
          if (!window.confirm(`确定删除商品“${prod.title}”吗？`)) return;
          shop.products = shop.products.filter((p) => p.id !== prod.id);
          saveShops();
          renderShopsList();
          populateBillProductSelect();
          showToast("商品已删除");
        });

        rowActions.appendChild(billBtn);
        rowActions.appendChild(editBtn);
        rowActions.appendChild(delBtn);

        row.appendChild(thumb);
        row.appendChild(info);
        row.appendChild(rowActions);
        prodList.appendChild(row);
      });
    }

    card.appendChild(prodList);
    shopsListEl.appendChild(card);
  });
}

function openShopDialog() {
  renderShopsList();
  if (typeof shopDialogEl.showModal === "function") {
    shopDialogEl.showModal();
  } else {
    shopDialogEl.setAttribute("open", "");
  }
}

function closeShopDialog() {
  if (typeof shopDialogEl.close === "function" && shopDialogEl.open) {
    shopDialogEl.close();
  } else {
    shopDialogEl.removeAttribute("open");
  }
}

function openShopFormDialog(shop = null) {
  if (shop) {
    shopFormTitleEl.textContent = "编辑店铺";
    shopIdInput.value = shop.id;
    shopNameInput.value = shop.name;
    shopTagInput.value = shop.tag;
    shopPayeeInput.value = shop.payeeFull;
  } else {
    shopFormTitleEl.textContent = "新增店铺";
    shopIdInput.value = "";
    shopFormEl.reset();
    shopTagInput.value = "淘宝";
  }
  if (typeof shopFormDialogEl.showModal === "function") {
    shopFormDialogEl.showModal();
  } else {
    shopFormDialogEl.setAttribute("open", "");
  }
}

function closeShopFormDialog() {
  if (typeof shopFormDialogEl.close === "function" && shopFormDialogEl.open) {
    shopFormDialogEl.close();
  } else {
    shopFormDialogEl.removeAttribute("open");
  }
}

function updateProductImagePreview(src) {
  const safe = isSafeImageSrc(src) ? String(src).trim() : "";
  if (safe) {
    productImagePreviewImgEl.src = safe;
    productImagePreviewImgEl.classList.remove("hidden");
    productImageFallbackEl.classList.add("hidden");
    productImagePreviewImgEl.onerror = () => {
      productImagePreviewImgEl.classList.add("hidden");
      productImageFallbackEl.classList.remove("hidden");
    };
  } else {
    productImagePreviewImgEl.removeAttribute("src");
    productImagePreviewImgEl.classList.add("hidden");
    productImageFallbackEl.classList.remove("hidden");
  }
}

function openProductFormDialog(shopId, product = null) {
  productShopIdInput.value = shopId;
  if (product) {
    productFormTitleEl.textContent = "编辑店铺商品";
    productIdInput.value = product.id;
    productTitleInput.value = product.title;
    productPriceInput.value = String(product.price);
    productSpecInput.value = product.spec;
    pendingProductImage = product.image || "";
    productImageUrlInput.value =
      pendingProductImage && !pendingProductImage.startsWith("data:image/")
        ? pendingProductImage
        : "";
    updateProductImagePreview(pendingProductImage);
  } else {
    productFormTitleEl.textContent = "添加店铺商品";
    productIdInput.value = "";
    productFormEl.reset();
    productShopIdInput.value = shopId;
    pendingProductImage = "";
    productImageUrlInput.value = "";
    updateProductImagePreview("");
  }
  if (typeof productFormDialogEl.showModal === "function") {
    productFormDialogEl.showModal();
  } else {
    productFormDialogEl.setAttribute("open", "");
  }
}

function closeProductFormDialog() {
  if (typeof productFormDialogEl.close === "function" && productFormDialogEl.open) {
    productFormDialogEl.close();
  } else {
    productFormDialogEl.removeAttribute("open");
  }
}

function closeBillDialog() {
  if (typeof billDialogEl.close === "function" && billDialogEl.open) {
    billDialogEl.close();
  } else {
    billDialogEl.removeAttribute("open");
  }
}

async function copyText(text, label) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    showToast(`已复制${label}`);
  } catch {
    showToast("复制失败，请长按手动复制");
  }
}

function downloadFile(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function escapeCsvCell(value) {
  const str = String(value ?? "");
  if (/[",\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function restoreSampleBills(confirmIfNotEmpty) {
  if (confirmIfNotEmpty && bills.length > 0) {
    if (!window.confirm("将载入 3 笔淘宝示例账单并合并到当前列表顶部，确定继续吗？")) {
      return;
    }
  }
  const samples = createSampleBills();
  bills = [...samples, ...bills];
  saveBills();
  renderBills();
  showToast("已载入淘宝示例账单");
}

function initEvents() {
  openShopsBtn.addEventListener("click", openShopDialog);
  openAddBtn.addEventListener("click", () => openBillDialog(null));
  emptyAddBtn.addEventListener("click", () => openBillDialog(null));
  loadSampleBtn.addEventListener("click", () => restoreSampleBills(false));
  resetSampleBtn.addEventListener("click", () => restoreSampleBills(true));

  closeDialogBtn.addEventListener("click", closeBillDialog);
  cancelDialogBtn.addEventListener("click", closeBillDialog);
  billDialogEl.addEventListener("click", (event) => {
    if (event.target === billDialogEl) closeBillDialog();
  });

  detailBackBtn.addEventListener("click", closeDetailDialog);
  detailMoreBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    const isHidden = detailMoreMenuEl.classList.contains("hidden");
    detailMoreMenuEl.classList.toggle("hidden", !isHidden);
    detailMoreBtn.setAttribute("aria-expanded", String(isHidden));
  });
  detailDialogEl.addEventListener("click", (event) => {
    if (!event.target.closest(".tb-more-wrap")) closeMoreMenu();
  });
  detailMoreMenuEl.addEventListener("click", (event) => {
    const item = event.target.closest("[data-menu-action]");
    if (!item) return;
    const action = item.dataset.menuAction;
    closeMoreMenu();
    if (action === "edit") detailEditBtn.click();
    else if (action === "copy") detailCopySummaryBtn.click();
    else if (action === "delete") detailDeleteBtn.click();
  });

  detailInvoiceRowEl.addEventListener("click", () => {
    showToast("电子发票凭证已归档");
  });
  detailPriceDetailBtn.addEventListener("click", () => {
    const bill = bills.find((b) => b.id === activeDetailId);
    if (!bill) return;
    showToast(
      `总价 ${formatMoney(bill.originalPrice)}，优惠 ${formatMoney(
        bill.discount
      )}，实付 ${formatMoney(bill.amount)}`
    );
  });
  detailInfoToggleBtn.addEventListener("click", () => {
    detailInfoExpanded = !detailInfoExpanded;
    const bill = bills.find((b) => b.id === activeDetailId);
    syncInfoCollapseUI(bill && bill.note ? 3 : 2);
  });
  detailAftersaleBtn.addEventListener("click", () => {
    detailStatusActionBtn.click();
  });
  detailServiceBtn.addEventListener("click", () => {
    showToast("在线客服：可点击复制订单编号联系商家处理");
  });
  detailEditBtn.addEventListener("click", () => {
    const bill = bills.find((b) => b.id === activeDetailId);
    if (!bill) return;
    openBillDialog(bill);
  });

  billShopProductSelect.addEventListener("change", () => {
    const val = billShopProductSelect.value;
    if (!val) return;
    const [shopId, prodId] = val.split("::");
    const shop = shops.find((s) => s.id === shopId);
    const prod = shop && shop.products.find((p) => p.id === prodId);
    if (shop && prod) {
      applyShopProductToBillForm(shop, prod);
    }
  });

  shopBackBtn.addEventListener("click", closeShopDialog);
  openAddShopBtn.addEventListener("click", () => openShopFormDialog(null));
  emptyAddShopBtn.addEventListener("click", () => openShopFormDialog(null));

  closeShopFormBtn.addEventListener("click", closeShopFormDialog);
  cancelShopFormBtn.addEventListener("click", closeShopFormDialog);
  shopFormDialogEl.addEventListener("click", (event) => {
    if (event.target === shopFormDialogEl) closeShopFormDialog();
  });

  shopFormEl.addEventListener("submit", (event) => {
    event.preventDefault();
    const editingId = shopIdInput.value.trim();
    const existing = editingId ? shops.find((s) => s.id === editingId) : null;
    const candidate = sanitizeShop({
      id: editingId || undefined,
      name: shopNameInput.value,
      tag: shopTagInput.value,
      payeeFull: shopPayeeInput.value || shopNameInput.value,
      products: existing ? existing.products : [],
    });
    if (!candidate) {
      showToast("请填写店铺名称");
      return;
    }
    const prevShops = shops;
    if (existing) {
      shops = shops.map((s) => (s.id === existing.id ? candidate : s));
    } else {
      shops.unshift(candidate);
    }
    if (!saveShops()) {
      shops = prevShops;
      return;
    }
    closeShopFormDialog();
    renderShopsList();
    populateBillProductSelect();
    showToast(existing ? "店铺已更新" : "已添加新店铺");
  });

  closeProductFormBtn.addEventListener("click", closeProductFormDialog);
  cancelProductFormBtn.addEventListener("click", closeProductFormDialog);
  productFormDialogEl.addEventListener("click", (event) => {
    if (event.target === productFormDialogEl) closeProductFormDialog();
  });

  productChooseImageBtn.addEventListener("click", () => {
    productImageFileInput.click();
  });

  productImageFileInput.addEventListener("change", async () => {
    const file = productImageFileInput.files && productImageFileInput.files[0];
    productImageFileInput.value = "";
    if (!file) return;
    try {
      const compressed = await compressImageFile(file);
      pendingProductImage = compressed;
      productImageUrlInput.value = "";
      updateProductImagePreview(pendingProductImage);
      showToast("已选择商品图片");
    } catch (err) {
      showToast(err && err.message ? err.message : "图片处理失败");
    }
  });

  productClearImageBtn.addEventListener("click", () => {
    pendingProductImage = "";
    productImageUrlInput.value = "";
    updateProductImagePreview("");
  });

  productImageUrlInput.addEventListener("input", () => {
    const val = productImageUrlInput.value.trim();
    pendingProductImage = val;
    updateProductImagePreview(val);
  });

  productFormEl.addEventListener("submit", (event) => {
    event.preventDefault();
    const shopId = productShopIdInput.value.trim();
    const prodId = productIdInput.value.trim();
    const shop = shops.find((s) => s.id === shopId);
    if (!shop) return;

    const candidate = sanitizeProduct({
      id: prodId || undefined,
      title: productTitleInput.value,
      price: productPriceInput.value,
      spec: productSpecInput.value,
      image: pendingProductImage,
    });
    if (!candidate) {
      showToast("请填写商品名称与有效价格");
      return;
    }

    const prevProducts = shop.products;
    if (prodId) {
      shop.products = shop.products.map((p) => (p.id === prodId ? candidate : p));
    } else {
      shop.products = [candidate, ...shop.products];
    }

    if (!saveShops()) {
      shop.products = prevProducts;
      return;
    }
    closeProductFormDialog();
    renderShopsList();
    populateBillProductSelect();
    showToast(prodId ? "商品已更新" : "已添加店铺商品");
  });

  billChooseImageBtn.addEventListener("click", () => {
    billImageFileInput.click();
  });

  billImageFileInput.addEventListener("change", async () => {
    const file = billImageFileInput.files && billImageFileInput.files[0];
    billImageFileInput.value = "";
    if (!file) return;
    try {
      const compressed = await compressImageFile(file);
      pendingFormImage = compressed;
      billImageUrlInput.value = "";
      updateFormImagePreview(pendingFormImage);
      showToast("已选择商品图片");
    } catch (err) {
      showToast(err && err.message ? err.message : "图片处理失败");
    }
  });

  billClearImageBtn.addEventListener("click", () => {
    pendingFormImage = "";
    billImageUrlInput.value = "";
    updateFormImagePreview("");
  });

  billImageUrlInput.addEventListener("input", () => {
    const val = billImageUrlInput.value.trim();
    pendingFormImage = val;
    updateFormImagePreview(val);
  });

  copyOrderBtn.addEventListener("click", () => {
    const bill = bills.find((b) => b.id === activeDetailId);
    if (bill) copyText(bill.orderNo, "订单号");
  });

  copyMerchantNoBtn.addEventListener("click", () => {
    const bill = bills.find((b) => b.id === activeDetailId);
    if (bill) copyText(bill.merchantOrderNo, "支付宝交易号");
  });

  detailCopySummaryBtn.addEventListener("click", () => {
    const bill = bills.find((b) => b.id === activeDetailId);
    if (!bill) return;
    const statusLabel = (STATUS_META[bill.status] || STATUS_META.success).label;
    const text = [
      `商户：${bill.merchant}`,
      `商品：${bill.title}`,
      `状态：${statusLabel}`,
      `实付款：${formatMoney(bill.amount)}`,
      `付款方式：${bill.paymentMethod}`,
      `交易时间：${formatTradeTime(bill.tradeTime)}`,
      `订单号：${bill.orderNo}`,
    ].join("\n");
    copyText(text, "账单详情");
  });

  detailStatusActionBtn.addEventListener("click", () => {
    const bill = bills.find((b) => b.id === activeDetailId);
    if (!bill) return;
    if (bill.status === "pending") {
      bill.status = "success";
      showToast("已确认付款，状态更新为交易成功");
    } else if (bill.status === "success") {
      bill.status = "refunded";
      showToast("已标记为已退款");
    } else {
      bill.status = "success";
      showToast("已恢复为交易成功");
    }
    saveBills();
    renderBills();
    openDetailDialog(bill.id);
  });

  detailDeleteBtn.addEventListener("click", () => {
    const bill = bills.find((b) => b.id === activeDetailId);
    if (!bill) return;
    if (!window.confirm(`确定要删除“${bill.merchant} - ${bill.title}”吗？`)) {
      return;
    }
    bills = bills.filter((item) => item.id !== bill.id);
    saveBills();
    closeDetailDialog();
    renderBills();
    showToast("账单已删除");
  });

  billFormEl.addEventListener("submit", (event) => {
    event.preventDefault();
    const editingId = billIdInput.value.trim();
    const existing = editingId ? bills.find((b) => b.id === editingId) : null;

    const candidate = sanitizeBill({
      id: editingId || undefined,
      merchant: billMerchantInput.value,
      title: billTitleInput.value,
      amount: billAmountInput.value,
      status: billStatusInput.value,
      originalPrice: billOriginalInput.value,
      discount: billDiscountInput.value,
      shipping: billShippingInput.value,
      paymentMethod: billMethodInput.value,
      category: existing ? existing.category : "淘宝购物",
      tradeTime: billTimeInput.value,
      payeeFull: billPayeeFullInput.value || billMerchantInput.value,
      orderNo: billOrderNoInput.value,
      merchantOrderNo: billMerchantNoInput.value,
      itemImage: pendingFormImage,
      note: billNoteInput.value,
    });

    if (!candidate) {
      showToast("请填写商户名称、商品说明和有效实付金额");
      return;
    }

    const prevBills = bills;
    if (existing) {
      bills = bills.map((item) => (item.id === existing.id ? candidate : item));
    } else {
      bills.unshift(candidate);
    }

    if (!saveBills()) {
      bills = prevBills;
      return;
    }
    showToast(existing ? "账单已更新" : "已记入新账单");
    closeBillDialog();
    renderBills();
    if (activeDetailId && existing && activeDetailId === existing.id) {
      openDetailDialog(candidate.id);
    }
  });

  statusTabsEl.addEventListener("click", (event) => {
    const btn = event.target.closest(".filter-tab");
    if (!btn) return;
    activeStatus = btn.dataset.status || "all";
    statusTabsEl.querySelectorAll(".filter-tab").forEach((tab) => {
      tab.classList.toggle("active", tab === btn);
    });
    renderBills();
  });

  monthFilterEl.addEventListener("change", () => {
    selectedMonth = monthFilterEl.value;
    renderBills();
  });

  searchInputEl.addEventListener("input", () => {
    searchQuery = searchInputEl.value;
    renderBills();
  });

  exportJsonBtn.addEventListener("click", () => {
    const payload = JSON.stringify({ version: 2, bills, shops }, null, 2);
    downloadFile(
      `taobao-bills-${toDatetimeLocalValue().slice(0, 10)}.json`,
      payload,
      "application/json"
    );
    showToast("已导出账单与店铺备份");
  });

  importJsonBtn.addEventListener("click", () => {
    importFileInput.click();
  });

  importFileInput.addEventListener("change", async () => {
    const file = importFileInput.files && importFileInput.files[0];
    importFileInput.value = "";
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (Array.isArray(parsed)) {
        const valid = parsed.map(sanitizeBill).filter(Boolean);
        if (valid.length === 0 && parsed.length > 0) throw new Error("invalid");
        bills = valid;
        saveBills();
        renderBills();
        showToast(`已导入 ${valid.length} 笔账单`);
        return;
      }
      if (parsed && typeof parsed === "object" && Array.isArray(parsed.bills)) {
        const validBills = parsed.bills.map(sanitizeBill).filter(Boolean);
        bills = validBills;
        saveBills();
        if (Array.isArray(parsed.shops)) {
          shops = parsed.shops.map(sanitizeShop).filter(Boolean);
          saveShops();
          populateBillProductSelect();
        }
        renderBills();
        showToast(`已导入 ${validBills.length} 笔账单`);
        return;
      }
      throw new Error("invalid");
    } catch {
      showToast("导入失败：JSON 格式无效");
    }
  });

  exportCsvBtn.addEventListener("click", () => {
    const headers = [
      "商户/店铺",
      "商品说明",
      "交易状态",
      "实付金额",
      "商品原价",
      "优惠抵扣",
      "运费",
      "付款方式",
      "账单分类",
      "交易时间",
      "订单号",
      "商户订单号",
      "备注",
    ];
    const rows = bills.map((b) => [
      b.merchant,
      b.title,
      (STATUS_META[b.status] || STATUS_META.success).label,
      formatPlainMoney(b.amount),
      formatPlainMoney(b.originalPrice),
      formatPlainMoney(b.discount),
      formatPlainMoney(b.shipping),
      b.paymentMethod,
      b.category,
      formatTradeTime(b.tradeTime),
      b.orderNo,
      b.merchantOrderNo,
      b.note,
    ]);
    const csv =
      "\uFEFF" +
      [headers, ...rows]
        .map((row) => row.map(escapeCsvCell).join(","))
        .join("\n");
    downloadFile(
      `taobao-bills-${toDatetimeLocalValue().slice(0, 10)}.csv`,
      csv,
      "text/csv;charset=utf-8"
    );
    showToast("已导出 CSV 表格");
  });
}

function initInstallPrompt() {
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredPrompt = event;
    installBtnEl.classList.remove("hidden");
  });

  installBtnEl.addEventListener("click", async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    installBtnEl.classList.add("hidden");
  });

  window.addEventListener("appinstalled", () => {
    deferredPrompt = null;
    installBtnEl.classList.add("hidden");
    updateEnvironmentBadges();
  });
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) return;
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

initTheme();
updateEnvironmentBadges();
window.addEventListener("online", updateEnvironmentBadges);
window.addEventListener("offline", updateEnvironmentBadges);
window
  .matchMedia("(display-mode: standalone)")
  .addEventListener("change", updateEnvironmentBadges);

bills = loadBills();
shops = loadShops();
populateBillProductSelect();
initEvents();
initInstallPrompt();
renderBills();
registerServiceWorker();
