// Main App Controller for DevCart AI

// State Management
let apiKey = localStorage.getItem('devcart_api_key') || localStorage.getItem('gemini_shopagent_api_key') || '';
let chatHistory = [];
let cart = []; // Array of { id, quantity }
let comparedProductIds = []; // Array of ids (max 3)

// DOM Elements
const chatMessages = document.getElementById('chat-messages');
const chatForm = document.getElementById('chat-form');
const chatInput = document.getElementById('chat-input');
const suggestionsContainer = document.getElementById('suggestions-container');
const btnSend = document.getElementById('btn-send');

const tabBtns = document.querySelectorAll('.tab-btn');
const tabPanes = document.querySelectorAll('.tab-pane');
const productsGrid = document.getElementById('products-grid');
const filterCategory = document.getElementById('filter-category');
const catalogSearch = document.getElementById('catalog-search');

const compareWorkspace = document.getElementById('compare-workspace');
const compareEmpty = document.getElementById('compare-empty');
const compareTableContainer = document.getElementById('compare-table-container');
const btnClearCompare = document.getElementById('btn-clear-compare');

const cartWorkspace = document.getElementById('cart-workspace');
const cartEmpty = document.getElementById('cart-empty');
const cartLayout = document.getElementById('cart-layout');
const cartItemsContainer = document.getElementById('cart-items-container');
const cartSubtotal = document.getElementById('cart-subtotal');
const cartTax = document.getElementById('cart-tax');
const cartTotal = document.getElementById('cart-total');
const btnCheckout = document.getElementById('btn-checkout');

const apiModal = document.getElementById('api-modal');
const btnApiModal = document.getElementById('btn-api-modal');
const btnCloseModal = document.getElementById('btn-close-modal');
const apiKeyInput = document.getElementById('api-key-input');
const btnSaveKey = document.getElementById('btn-save-key');
const btnUseDemo = document.getElementById('btn-use-demo');
const apiStatusCard = document.getElementById('api-status-card');
const apiStatusText = document.getElementById('api-status-text');
const appModeBadge = document.getElementById('app-mode-badge');
const appModeText = document.getElementById('app-mode-text');

const productDetailModal = document.getElementById('product-detail-modal');
const btnCloseDetailModal = document.getElementById('btn-close-detail-modal');
const productDetailLayout = document.getElementById('product-detail-layout');

const compareBadge = document.getElementById('compare-badge');
const cartBadge = document.getElementById('cart-badge');

// ==========================================================================
// Initialization
// ==========================================================================
function init() {
  // Check API Key
  updateApiStatusUI();

  // Load Saved Cart
  const savedCart = localStorage.getItem('devcart_cart') || localStorage.getItem('gemini_shopagent_cart');
  if (savedCart) {
    try {
      cart = JSON.parse(savedCart);
      updateCartUI();
    } catch(e) {
      console.error("Error loading cart", e);
    }
  }

  // Bind Event Listeners
  bindEvents();

  // Render Product Catalog
  renderCatalog(PRODUCTS);
}

// ==========================================================================
// Event Binding
// ==========================================================================
function bindEvents() {
  // Chat Submit
  chatForm.addEventListener('submit', handleChatSubmit);

  // Suggestions
  suggestionsContainer.addEventListener('click', (e) => {
    const pill = e.target.closest('.suggestion-pill');
    if (pill) {
      const prompt = pill.dataset.prompt;
      chatInput.value = prompt;
      chatForm.dispatchEvent(new Event('submit'));
    }
  });

  // Tabs Navigation
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      switchTab(btn.dataset.tab);
    });
  });

  // Catalog Filters
  filterCategory.addEventListener('change', filterCatalog);
  catalogSearch.addEventListener('input', filterCatalog);

  // Clear Comparison
  btnClearCompare.addEventListener('click', clearComparison);

  // API Modal open/close
  btnApiModal.addEventListener('click', () => {
    apiKeyInput.value = apiKey;
    apiModal.style.display = 'flex';
  });
  btnCloseModal.addEventListener('click', () => {
    apiModal.style.display = 'none';
  });
  btnUseDemo.addEventListener('click', () => {
    apiModal.style.display = 'none';
  });
  btnSaveKey.addEventListener('click', saveApiKey);

  // Detail Modal close
  btnCloseDetailModal.addEventListener('click', () => {
    productDetailModal.style.display = 'none';
  });

  // Click outside modals to close
  window.addEventListener('click', (e) => {
    if (e.target === apiModal) apiModal.style.display = 'none';
    if (e.target === productDetailModal) productDetailModal.style.display = 'none';
  });

  // Checkout action
  btnCheckout.addEventListener('click', () => {
    showToast("Simulating secure checkout... Thank you for shopping!", "success");
    cart = [];
    localStorage.removeItem('devcart_cart');
    localStorage.removeItem('gemini_shopagent_cart');
    updateCartUI();
  });
}

// ==========================================================================
// API Key & Status Management
// ==========================================================================
function updateApiStatusUI() {
  const dot = apiStatusCard.querySelector('.status-dot');
  const badgeDot = appModeBadge.querySelector('.badge-dot');

  if (apiKey && apiKey.trim() !== '') {
    // API Key present
    dot.className = 'status-dot connected';
    apiStatusText.textContent = 'Connected to Gemini API';
    badgeDot.className = 'badge-dot live';
    appModeText.textContent = 'Gemini Active';
  } else {
    // No API Key
    dot.className = 'status-dot';
    apiStatusText.textContent = 'Not Configured (Demo Mode)';
    badgeDot.className = 'badge-dot pulse';
    appModeText.textContent = 'Demo Mode';
  }
}

function saveApiKey() {
  const inputVal = apiKeyInput.value.trim();
  if (inputVal === '') {
    apiKey = '';
    localStorage.removeItem('devcart_api_key');
    localStorage.removeItem('gemini_shopagent_api_key');
    showToast("API Key cleared. Switched to Demo Mode.", "info");
  } else {
    apiKey = inputVal;
    localStorage.setItem('devcart_api_key', inputVal);
    showToast("API Key saved successfully!", "success");
  }
  updateApiStatusUI();
  apiModal.style.display = 'none';
}

// ==========================================================================
// Tab Navigation helper
// ==========================================================================
function switchTab(tabId) {
  tabBtns.forEach(btn => {
    if (btn.dataset.tab === tabId) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  tabPanes.forEach(pane => {
    if (pane.id === tabId) {
      pane.classList.add('active');
    } else {
      pane.classList.remove('active');
    }
  });
}

// ==========================================================================
// Product Catalog Management
// ==========================================================================
function renderCatalog(productsList) {
  productsGrid.innerHTML = '';
  
  if (productsList.length === 0) {
    productsGrid.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1">
        <div class="empty-icon"><i class="fa-solid fa-magnifying-glass"></i></div>
        <h3>No products match your search</h3>
        <p>Try tweaking your filter category or search keywords.</p>
      </div>
    `;
    return;
  }

  productsList.forEach(prod => {
    const card = document.createElement('div');
    card.className = 'product-card';
    
    const isCompared = comparedProductIds.includes(prod.id);
    
    card.innerHTML = `
      <div class="product-img-wrapper">
        <img src="${prod.image}" alt="${prod.name}" loading="lazy">
        <span class="product-badge">${prod.category}</span>
        
        <div class="product-compare-checkbox">
          <input type="checkbox" id="comp-${prod.id}" data-id="${prod.id}" ${isCompared ? 'checked' : ''}>
          <label for="comp-${prod.id}" class="compare-check-label" title="Compare this item">
            <i class="fa-solid fa-code-compare"></i>
          </label>
        </div>
      </div>
      <div class="product-card-body">
        <h3>${prod.name}</h3>
        <div class="product-rating">
          <span class="rating-stars">${renderStars(prod.rating)}</span>
          <span>(${prod.reviews} reviews)</span>
        </div>
        <p class="prod-desc">${prod.description}</p>
        <div class="product-price-row">
          <span class="price">$${prod.price.toFixed(2)}</span>
        </div>
        <div class="product-actions">
          <button class="btn btn-details" data-id="${prod.id}">Details</button>
          <button class="btn btn-add-list" data-id="${prod.id}">
            <i class="fa-solid fa-plus"></i> Add
          </button>
        </div>
      </div>
    `;

    // Compare checkbox action
    const chk = card.querySelector(`#comp-${prod.id}`);
    chk.addEventListener('change', (e) => {
      handleCompareToggle(prod.id, e.target.checked);
    });

    // Details button action
    const btnDet = card.querySelector('.btn-details');
    btnDet.addEventListener('click', () => {
      showProductDetails(prod.id);
    });

    // Add to list button action
    const btnAdd = card.querySelector('.btn-add-list');
    btnAdd.addEventListener('click', () => {
      addToCart(prod.id);
    });

    productsGrid.appendChild(card);
  });
}

function renderStars(rating) {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 >= 0.5 ? 1 : 0;
  const emptyStars = 5 - fullStars - halfStar;
  
  let starsHtml = '';
  for (let i = 0; i < fullStars; i++) starsHtml += '<i class="fa-solid fa-star"></i>';
  if (halfStar) starsHtml += '<i class="fa-solid fa-star-half-stroke"></i>';
  for (let i = 0; i < emptyStars; i++) starsHtml += '<i class="fa-regular fa-star"></i>';
  
  return starsHtml;
}

function filterCatalog() {
  const cat = filterCategory.value;
  const query = catalogSearch.value.trim().toLowerCase();
  
  const filtered = PRODUCTS.filter(prod => {
    // Category check
    let categoryMatch = false;
    if (cat === 'all') categoryMatch = true;
    else if (cat === 'electronics' && prod.category.toLowerCase().includes('electronics')) categoryMatch = true;
    else if (cat === 'fitness' && prod.category.toLowerCase().includes('fitness')) categoryMatch = true;
    else if (cat === 'office' && prod.category.toLowerCase().includes('office')) categoryMatch = true;
    
    // Search query check
    const queryMatch = prod.name.toLowerCase().includes(query) || 
                       prod.description.toLowerCase().includes(query) ||
                       prod.category.toLowerCase().includes(query);
                       
    return categoryMatch && queryMatch;
  });
  
  renderCatalog(filtered);
}

// ==========================================================================
// Product Detail Modal View
// ==========================================================================
function showProductDetails(id) {
  const prod = PRODUCTS.find(p => p.id === id);
  if (!prod) return;

  let specsHtml = '';
  for (const [key, value] of Object.entries(prod.specs)) {
    specsHtml += `
      <div class="spec-item">
        <span class="spec-name">${key}</span>
        <span class="spec-value">${value}</span>
      </div>
    `;
  }

  productDetailLayout.innerHTML = `
    <div class="detail-img-col">
      <img src="${prod.image}" alt="${prod.name}">
    </div>
    <div class="detail-info-col">
      <span class="detail-category">${prod.category}</span>
      <h2>${prod.name}</h2>
      <div class="detail-rating">
        <span class="rating-stars">${renderStars(prod.rating)}</span>
        <span>(${prod.reviews} customer reviews)</span>
      </div>
      <p class="detail-desc">${prod.description}</p>
      
      <div class="detail-specs">
        <h4 style="margin-bottom: 10px; font-family: var(--font-heading)">Technical Specifications</h4>
        ${specsHtml}
      </div>

      <div class="detail-actions">
        <button class="btn btn-secondary glass btn-compare-detail" data-id="${prod.id}">
          <i class="fa-solid fa-code-compare"></i> Compare
        </button>
        <button class="btn btn-primary btn-add-detail" data-id="${prod.id}">
          <i class="fa-solid fa-cart-plus"></i> Add to List - $${prod.price.toFixed(2)}
        </button>
      </div>
    </div>
  `;

  // Bind Actions in modal
  const btnComp = productDetailLayout.querySelector('.btn-compare-detail');
  btnComp.addEventListener('click', () => {
    const isCompared = comparedProductIds.includes(prod.id);
    handleCompareToggle(prod.id, !isCompared);
    productDetailModal.style.display = 'none';
  });

  const btnAdd = productDetailLayout.querySelector('.btn-add-detail');
  btnAdd.addEventListener('click', () => {
    addToCart(prod.id);
    productDetailModal.style.display = 'none';
  });

  productDetailModal.style.display = 'flex';
}

// ==========================================================================
// Product Comparison Logic
// ==========================================================================
function handleCompareToggle(id, shouldAdd) {
  if (shouldAdd) {
    if (comparedProductIds.length >= 3) {
      showToast("You can compare up to 3 products at a time.", "warning");
      // Uncheck
      const chk = document.getElementById(`comp-${id}`);
      if (chk) chk.checked = false;
      return;
    }
    if (!comparedProductIds.includes(id)) {
      comparedProductIds.push(id);
      showToast("Added to comparison list.", "info");
    }
  } else {
    comparedProductIds = comparedProductIds.filter(pid => pid !== id);
    showToast("Removed from comparison list.", "info");
  }
  
  updateCompareUI();
}

function clearComparison() {
  comparedProductIds = [];
  // Uncheck all check boxes
  document.querySelectorAll('.product-compare-checkbox input').forEach(input => {
    input.checked = false;
  });
  updateCompareUI();
  showToast("Cleared comparison list.", "info");
}

function updateCompareUI() {
  // Sync Badge
  if (comparedProductIds.length > 0) {
    compareBadge.textContent = comparedProductIds.length;
    compareBadge.style.display = 'inline-block';
    btnClearCompare.style.display = 'inline-block';
  } else {
    compareBadge.style.display = 'none';
    btnClearCompare.style.display = 'none';
  }

  // Sync checkboxes across entire document
  document.querySelectorAll('.product-compare-checkbox input').forEach(input => {
    const pid = input.dataset.id;
    input.checked = comparedProductIds.includes(pid);
  });

  if (comparedProductIds.length === 0) {
    compareEmpty.style.display = 'flex';
    compareTableContainer.style.display = 'none';
    return;
  }

  compareEmpty.style.display = 'none';
  compareTableContainer.style.display = 'block';

  const prods = comparedProductIds.map(pid => PRODUCTS.find(p => p.id === pid)).filter(Boolean);

  // Build spec rows keys (all unique spec keys across compared items)
  const specKeys = new Set();
  prods.forEach(p => {
    Object.keys(p.specs).forEach(k => specKeys.add(k));
  });

  let thProductRow = '<th>Product</th>';
  let priceRow = '<th>Price</th>';
  let ratingRow = '<th>Rating</th>';
  let specsRows = '';
  let featuresRow = '<th>Key Features</th>';
  let prosRow = '<th>Pros</th>';
  let consRow = '<th>Cons</th>';
  let actionRow = '<th>Action</th>';

  prods.forEach(p => {
    thProductRow += `
      <td class="col-product">
        <div class="compare-product-header">
          <img src="${p.image}" alt="${p.name}">
          <h4>${p.name}</h4>
        </div>
      </td>
    `;
    priceRow += `<td><span class="price">$${p.price.toFixed(2)}</span></td>`;
    ratingRow += `
      <td>
        <div style="display:flex; flex-direction:column; gap:4px">
          <span style="color:var(--warning-color)">${renderStars(p.rating)}</span>
          <span style="font-size:0.75rem; color:var(--text-secondary)">${p.rating} / 5 (${p.reviews} reviews)</span>
        </div>
      </td>
    `;
    featuresRow += `
      <td>
        <ul style="padding-left:14px; margin:0">
          ${p.features.map(f => `<li>${f}</li>`).join('')}
        </ul>
      </td>
    `;
    prosRow += `
      <td class="pro-list">
        <ul style="padding-left:14px; margin:0">
          ${p.pros.map(pr => `<li><i class="fa-solid fa-circle-check"></i> ${pr}</li>`).join('')}
        </ul>
      </td>
    `;
    consRow += `
      <td class="con-list">
        <ul style="padding-left:14px; margin:0">
          ${p.cons.map(c => `<li><i class="fa-solid fa-circle-xmark"></i> ${c}</li>`).join('')}
        </ul>
      </td>
    `;
    actionRow += `
      <td>
        <button class="btn btn-primary btn-block btn-add-list" onclick="addToCart('${p.id}')">
          <i class="fa-solid fa-plus"></i> Add to List
        </button>
      </td>
    `;
  });

  Array.from(specKeys).forEach(key => {
    specsRows += `<tr><th>${key}</th>`;
    prods.forEach(p => {
      specsRows += `<td>${p.specs[key] || '-'}</td>`;
    });
    specsRows += '</tr>';
  });

  compareTableContainer.innerHTML = `
    <table class="compare-table">
      <thead>
        <tr>${thProductRow}</tr>
      </thead>
      <tbody>
        <tr>${priceRow}</tr>
        <tr>${ratingRow}</tr>
        ${specsRows}
        <tr>${featuresRow}</tr>
        <tr>${prosRow}</tr>
        <tr>${consRow}</tr>
        <tr>${actionRow}</tr>
      </tbody>
    </table>
  `;
}

// ==========================================================================
// Shopping Cart Logic
// ==========================================================================
function addToCart(productId) {
  const existing = cart.find(item => item.id === productId);
  const prod = PRODUCTS.find(p => p.id === productId);
  if (!prod) return;

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ id: productId, quantity: 1 });
  }

  showToast(`Added ${prod.name} to shopping list!`, "success");
  localStorage.setItem('devcart_cart', JSON.stringify(cart));
  updateCartUI();
}

function updateCartQuantity(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) {
    cart = cart.filter(i => i.id !== productId);
    showToast("Removed from shopping list.", "info");
  }

  localStorage.setItem('devcart_cart', JSON.stringify(cart));
  updateCartUI();
}

function updateCartUI() {
  // Sync Badge
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  if (totalItems > 0) {
    cartBadge.textContent = totalItems;
    cartBadge.style.display = 'inline-block';
  } else {
    cartBadge.style.display = 'none';
  }

  if (cart.length === 0) {
    cartEmpty.style.display = 'flex';
    cartLayout.style.display = 'none';
    return;
  }

  cartEmpty.style.display = 'none';
  cartLayout.style.display = 'grid';

  cartItemsContainer.innerHTML = '';
  
  let subtotal = 0;

  cart.forEach(item => {
    const prod = PRODUCTS.find(p => p.id === item.id);
    if (!prod) return;

    const rowTotal = prod.price * item.quantity;
    subtotal += rowTotal;

    const itemEl = document.createElement('div');
    itemEl.className = 'cart-item';
    itemEl.innerHTML = `
      <img src="${prod.image}" alt="${prod.name}" class="cart-item-img">
      <div class="cart-item-details">
        <h4>${prod.name}</h4>
        <p>${prod.category}</p>
      </div>
      <div class="cart-item-qty">
        <button class="qty-btn" onclick="updateCartQuantity('${prod.id}', -1)"><i class="fa-solid fa-minus"></i></button>
        <span style="font-weight: 600; width: 20px; text-align: center">${item.quantity}</span>
        <button class="qty-btn" onclick="updateCartQuantity('${prod.id}', 1)"><i class="fa-solid fa-plus"></i></button>
      </div>
      <div class="cart-item-price-col">
        <span class="price">$${rowTotal.toFixed(2)}</span>
        <span style="font-size: 0.72rem; color:var(--text-secondary)">$${prod.price.toFixed(2)} each</span>
      </div>
    `;
    cartItemsContainer.appendChild(itemEl);
  });

  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
  cartTax.textContent = `$${tax.toFixed(2)}`;
  cartTotal.textContent = `$${total.toFixed(2)}`;
}

// Global functions for inline HTML event bindings
window.updateCartQuantity = updateCartQuantity;
window.addToCart = addToCart;

// ==========================================================================
// Toast Messaging System
// ==========================================================================
function showToast(message, type = "info") {
  const toast = document.createElement('div');
  toast.className = `toast-message ${type} glass`;
  
  let icon = '<i class="fa-solid fa-info-circle"></i>';
  if (type === 'success') icon = '<i class="fa-solid fa-circle-check"></i>';
  if (type === 'warning') icon = '<i class="fa-solid fa-triangle-exclamation"></i>';
  if (type === 'danger') icon = '<i class="fa-solid fa-skull-crossbones"></i>';

  toast.innerHTML = `
    ${icon}
    <span>${message}</span>
  `;
  
  document.body.appendChild(toast);
  
  // Inject toast container styling dynamically if not in CSS (it is basic, but let's make it look solid)
  // Animation done in JS/CSS
  setTimeout(() => {
    toast.classList.add('visible');
  }, 10);

  setTimeout(() => {
    toast.classList.remove('visible');
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3000);
}

// Toast Styles injected dynamically
const style = document.createElement('style');
style.textContent = `
.toast-message {
  position: fixed;
  bottom: 24px;
  right: 24px;
  padding: 12px 20px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 0.88rem;
  z-index: 200;
  transform: translateY(20px);
  opacity: 0;
  transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275), opacity 0.3s;
  border: 1px solid var(--border-glass);
}
.toast-message.visible {
  transform: translateY(0);
  opacity: 1;
}
.toast-message.success { border-color: var(--success-color); color: var(--success-color); background: rgba(16, 185, 129, 0.08); }
.toast-message.warning { border-color: var(--warning-color); color: var(--warning-color); background: rgba(245, 158, 11, 0.08); }
.toast-message.info { border-color: var(--primary-light); color: var(--text-primary); background: rgba(99, 102, 241, 0.08); }
`;
document.head.appendChild(style);

// ==========================================================================
// Chat AI Agent Integration (Gemini & Fallback Demo Mode)
// ==========================================================================
async function handleChatSubmit(e) {
  e.preventDefault();
  const prompt = chatInput.value.trim();
  if (prompt === '') return;

  // Add User Message to Chat Bubble
  appendChatMessage(prompt, 'user');
  chatInput.value = '';
  chatInput.focus();

  // Show Typing indicator
  const typingEl = showTypingIndicator();

  // Add to context history
  chatHistory.push({ role: 'user', content: prompt });

  try {
    let replyText = '';
    
    if (apiKey && apiKey.trim() !== '') {
      // Execute live Gemini API Call
      replyText = await callGeminiAPI(prompt);
    } else {
      // Execute Demo Response simulation
      replyText = await simulateDemoAgentResponse(prompt);
    }

    // Hide Typing Indicator
    typingEl.remove();

    // Process structured tags in reply and update UI state
    const processedText = processAgentCommands(replyText);

    // Append AI Response
    appendChatMessage(processedText, 'assistant');
    chatHistory.push({ role: 'model', content: replyText });

  } catch (err) {
    console.error("AI Error:", err);
    typingEl.remove();
    appendChatMessage(`Sorry, I encountered an error: ${err.message}. Please check your API Key configuration.`, 'system');
  }
}

function appendChatMessage(text, sender) {
  const msg = document.createElement('div');
  msg.className = `message ${sender}-msg`;
  
  let avatarIcon = '<i class="fa-solid fa-robot"></i>';
  if (sender === 'user') avatarIcon = '<i class="fa-solid fa-user"></i>';
  if (sender === 'system') avatarIcon = '<i class="fa-solid fa-triangle-exclamation"></i>';

  // Render markdown-like bullet points or list items simply
  let htmlContent = text
    .replace(/\n/g, '<br>')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>');

  msg.innerHTML = `
    <div class="msg-avatar">${avatarIcon}</div>
    <div class="msg-bubble">${htmlContent}</div>
  `;
  
  chatMessages.appendChild(msg);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function showTypingIndicator() {
  const typing = document.createElement('div');
  typing.className = 'typing-indicator';
  typing.innerHTML = `
    <span class="typing-dot"></span>
    <span class="typing-dot"></span>
    <span class="typing-dot"></span>
  `;
  chatMessages.appendChild(typing);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  return typing;
}

// ==========================================================================
// Gemini API Communication Channel
// ==========================================================================
async function callGeminiAPI(userPrompt) {
  const modelName = "gemini-1.5-flash"; // Standard efficient model
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`;

  // Assemble catalog data context to send with system instructions
  const productString = PRODUCTS.map(p => {
    return `- ID: ${p.id}\n  Name: ${p.name}\n  Category: ${p.category}\n  Price: $${p.price}\n  Rating: ${p.rating} (${p.reviews} reviews)\n  Specs: ${JSON.stringify(p.specs)}\n  Pros: ${p.pros.join(', ')}\n  Cons: ${p.cons.join(', ')}`;
  }).join('\n\n');

  const systemInstructions = `You are Aura, a friendly, professional AI Personal Shopping Expert.
You have access to a specific product catalog which is supplied below.
Your objective is to help the user find products, compare them, and manage their cart.

Product Catalog:
${productString}

Guidelines:
1. Always suggest products that are inside the catalog. Do not invent products.
2. In your response, when you want to perform action on the user interface, append special control tags at the VERY END of your reply.
   These tags will be parsed by the client side UI and executed automatically. You can chain multiple tags.
   Available control tags:
   - To show items by query or category: [[SEARCH: query_term]]
   - To load the comparison grid for up to 3 products: [[COMPARE: product_id_1, product_id_2]]
   - To add a product directly to the shopping list: [[ADD_TO_CART: product_id]]
   - To navigate the user's dashboard view: [[NAVIGATE: tab-search | tab-compare | tab-cart]]
   
   Examples:
   - "I've searched for the headphones for you. [[SEARCH: headphones]] [[NAVIGATE: tab-search]]"
   - "Comparing AuraSound Max and EchoBuds Air side by side: [[COMPARE: prod-101, prod-102]] [[NAVIGATE: tab-compare]]"
   - "I have added the VeloFit smartwatch to your shopping list. [[ADD_TO_CART: prod-103]]"

Keep replies relatively brief, engaging, and focused on helping the customer make the right choice.`;

  // Format request payload
  const contents = [];
  
  // Format past history
  chatHistory.slice(-10).forEach(h => {
    contents.push({
      role: h.role === 'user' ? 'user' : 'model',
      parts: [{ text: h.content }]
    });
  });

  // Ensure current prompt is included if not already
  if (contents.length === 0 || contents[contents.length - 1].parts[0].text !== userPrompt) {
    contents.push({
      role: 'user',
      parts: [{ text: userPrompt }]
    });
  }

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      contents: contents,
      systemInstruction: {
        parts: [{ text: systemInstructions }]
      },
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 800
      }
    })
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    const errMsg = errorData.error?.message || `HTTP ${response.status}`;
    throw new Error(errMsg);
  }

  const data = await response.json();
  const reply = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!reply) throw new Error("Received empty response from Gemini API.");
  
  return reply;
}

// ==========================================================================
// Agent UI Commands Parsing
// ==========================================================================
function processAgentCommands(text) {
  // Regex to match [[COMMAND: args]]
  const commandRegex = /\[\[([A-Z_]+):\s*([^\]]+)\]\]/g;
  let match;
  let cleanText = text;

  // Temporary container to execute after text is cleaned
  const actionsToRun = [];

  while ((match = commandRegex.exec(text)) !== null) {
    const command = match[1];
    const args = match[2].trim();
    
    // Remove command from the text displayed to user
    cleanText = cleanText.replace(match[0], '');

    actionsToRun.push({ command, args });
  }

  // Execute Actions
  actionsToRun.forEach(action => {
    try {
      executeAction(action.command, action.args);
    } catch(err) {
      console.warn("Failed executing action:", action, err);
    }
  });

  return cleanText.trim();
}

function executeAction(command, args) {
  console.log(`Executing Agent Action: ${command} with args: ${args}`);
  
  switch(command) {
    case 'SEARCH':
      catalogSearch.value = args;
      filterCategory.value = 'all';
      filterCatalog();
      switchTab('tab-search');
      break;
      
    case 'COMPARE':
      // Split product IDs
      const pids = args.split(',').map(s => s.trim());
      // Clear current compared
      comparedProductIds = [];
      pids.forEach(pid => {
        const prod = PRODUCTS.find(p => p.id === pid);
        if (prod && comparedProductIds.length < 3) {
          comparedProductIds.push(pid);
        }
      });
      updateCompareUI();
      switchTab('tab-compare');
      break;
      
    case 'ADD_TO_CART':
      addToCart(args);
      break;
      
    case 'NAVIGATE':
      if (args === 'tab-search' || args === 'tab-compare' || args === 'tab-cart') {
        switchTab(args);
      }
      break;
      
    default:
      console.warn("Unknown agent command:", command);
  }
}

// ==========================================================================
// Mock Demo Agent (Fallbacks when no API Key)
// ==========================================================================
function simulateDemoAgentResponse(prompt) {
  return new Promise((resolve) => {
    // 1-1.5s delay to feel like a real AI processing
    setTimeout(() => {
      const lower = prompt.toLowerCase();
      
      // 1. Search requests
      if (lower.includes('headphone') || lower.includes('earbud') || lower.includes('sound') || lower.includes('audio') || lower.includes('music')) {
        resolve(`I have searched our catalog for audio gear. We have two premium options:
- **AuraSound Max** ($249.99): Premium over-ear headphones with 45-hr battery life and top-tier noise cancelling.
- **EchoBuds Air** ($129.99): Lightweight, sweatproof true wireless earbuds.

I've opened the product tab and filtered the results. Try asking me to compare them! [[SEARCH: audio]] [[NAVIGATE: tab-search]]`);
        return;
      }
      
      if (lower.includes('watch') || lower.includes('fitness') || lower.includes('tracker') || lower.includes('band') || lower.includes('pulse') || lower.includes('steps')) {
        resolve(`I've found two excellent fitness wear products:
- **VeloFit Pro** ($199.99): Advanced GPS smartwatch with a rugged titanium case and 10-day battery.
- **FitBand Elite** ($79.99): Minimalist, ultra-light tracking band with basic heart rate monitors.

I've filtered the product catalogue for you. [[SEARCH: fitness]] [[NAVIGATE: tab-search]]`);
        return;
      }

      if (lower.includes('chair') || lower.includes('ergonomic') || lower.includes('office') || lower.includes('seat')) {
        resolve(`A comfortable seat is crucial. I highly recommend the **FlexiSpine Ergonomic Chair** ($349.99). It features breathable active mesh, dynamic self-adjusting lumbar support, and adjustable 3D armrests.

I have updated the catalog search to show it to you. [[SEARCH: chair]] [[NAVIGATE: tab-search]]`);
        return;
      }

      if (lower.includes('bottle') || lower.includes('water') || lower.includes('flask') || lower.includes('hydration')) {
        resolve(`Check out the **HydroFlask Nomad** ($49.99). It is a smart vacuum-insulated stainless steel bottle that displays temperature on its cap and glows to remind you to drink. 
        
I've filtered the catalog. [[SEARCH: water]] [[NAVIGATE: tab-search]]`);
        return;
      }

      if (lower.includes('projector') || lower.includes('movie') || lower.includes('cinema') || lower.includes('show')) {
        resolve(`Our top-selling portable display is the **PixelView Go Projector** ($299.99). It's soda-can-sized, projects up to 100", and has built-in streaming apps.
        
I've updated the catalog. [[SEARCH: projector]] [[NAVIGATE: tab-search]]`);
        return;
      }

      // 2. Comparison Requests
      if (lower.includes('compare')) {
        if (lower.includes('headphone') || lower.includes('earbud') || lower.includes('sound') || lower.includes('audio') || lower.includes('aurasound') || lower.includes('echobuds')) {
          resolve(`Here is a detailed comparison of our two main audio devices: the AuraSound Max and EchoBuds Air. 

- **AuraSound Max** features superior Hybrid ANC, massive 45-hour battery life, and spatial over-ear sound.
- **EchoBuds Air** offers environmental noise cancellation in a sweatproof true-wireless form factor for half the price.

I've loaded them side-by-side in the Comparison view. [[COMPARE: prod-101, prod-102]] [[NAVIGATE: tab-compare]]`);
          return;
        }
        
        if (lower.includes('watch') || lower.includes('fitness') || lower.includes('tracker') || lower.includes('velofit') || lower.includes('fitband')) {
          resolve(`Comparing the VeloFit Pro smartwatch and FitBand Elite side-by-side:

- **VeloFit Pro** features robust multi-GPS satellite tracking, high durability (titanium build), and a comprehensive range of health sensors.
- **FitBand Elite** is ultra-lightweight and budget friendly, focusing on steps and notifications without standalone GPS.

I've opened the comparison table for them. [[COMPARE: prod-103, prod-104]] [[NAVIGATE: tab-compare]]`);
          return;
        }

        // Generic comparison
        resolve(`To compare products, specify which products you want me to align. For example, say: *"Compare headphones"* or *"Compare VeloFit Pro and FitBand Elite"*. You can also click the comparison checkboxes in the product catalog.`);
        return;
      }

      // 3. Add to Cart Requests
      if (lower.includes('add') || lower.includes('cart') || lower.includes('buy') || lower.includes('list')) {
        let addedProdId = '';
        let addedProdName = '';
        
        if (lower.includes('sound') || lower.includes('headphone') || lower.includes('max') || lower.includes('101')) {
          addedProdId = 'prod-101';
          addedProdName = 'AuraSound Max';
        } else if (lower.includes('earbud') || lower.includes('echo') || lower.includes('102')) {
          addedProdId = 'prod-102';
          addedProdName = 'EchoBuds Air';
        } else if (lower.includes('velofit') || lower.includes('watch') || lower.includes('103')) {
          addedProdId = 'prod-103';
          addedProdName = 'VeloFit Pro';
        } else if (lower.includes('fitband') || lower.includes('band') || lower.includes('elite') || lower.includes('104')) {
          addedProdId = 'prod-104';
          addedProdName = 'FitBand Elite';
        } else if (lower.includes('chair') || lower.includes('spine') || lower.includes('105')) {
          addedProdId = 'prod-105';
          addedProdName = 'FlexiSpine Ergonomic Chair';
        } else if (lower.includes('light') || lower.includes('glow') || lower.includes('ambient') || lower.includes('106')) {
          addedProdId = 'prod-106';
          addedProdName = 'LumiGlow Ambient Light';
        } else if (lower.includes('bottle') || lower.includes('flask') || lower.includes('nomad') || lower.includes('107')) {
          addedProdId = 'prod-107';
          addedProdName = 'HydroFlask Nomad';
        } else if (lower.includes('projector') || lower.includes('pixel') || lower.includes('108')) {
          addedProdId = 'prod-108';
          addedProdName = 'PixelView Go Projector';
        }

        if (addedProdId) {
          resolve(`Certainly! I've added the **${addedProdName}** to your shopping list. You can see your updated totals and subtotal in the right pane. [[ADD_TO_CART: ${addedProdId}]] [[NAVIGATE: tab-cart]]`);
        } else {
          resolve(`I'd be happy to add an item to your cart. Could you please specify which product? For example: *"Add the headphones to my cart"*.`);
        }
        return;
      }

      // Default response
      resolve(`Hello! I'm Aura, your DevCart AI assistant. I can query our database, place items in comparisons, or add them to your shopping list.

Try asking me:
- *"Search for a smartwatch"*
- *"Compare AuraSound Max and EchoBuds"*
- *"Add the ergonomic office chair"*

You can also input your **Gemini API Key** in the header settings to unlock real generative dialogue!`);
    }, 1200);
  });
}

// Start the application
window.onload = init;
