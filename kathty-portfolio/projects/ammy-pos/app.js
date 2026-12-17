const DEFAULT_MENU=[{"id": 1, "name": "Khanom Jeen Buffet - Adult", "category": "Buffet", "price": 35, "options": ["1.5 hrs", "10am-8pm"]}, {"id": 2, "name": "Khanom Jeen Buffet - Kids under 11", "category": "Buffet", "price": 17.5, "options": ["Half price", "1.5 hrs"]}, {"id": 3, "name": "Mookata Set for 2", "category": "Hot Pot", "price": 39, "options": ["Pork/Beef slice", "Seafood", "Vegetables", "Glass noodles"]}, {"id": 4, "name": "Mixed Pork Set", "category": "Add-ons", "price": 20, "options": []}, {"id": 5, "name": "Mixed Beef Set", "category": "Add-ons", "price": 20, "options": []}, {"id": 6, "name": "Mixed Seafood Set", "category": "Add-ons", "price": 25, "options": []}, {"id": 7, "name": "Sliced Pork", "category": "Add-ons", "price": 10, "options": []}, {"id": 8, "name": "Sliced Pork Belly", "category": "Add-ons", "price": 10, "options": []}, {"id": 9, "name": "Prawns", "category": "Add-ons", "price": 15, "options": []}, {"id": 10, "name": "Squid", "category": "Add-ons", "price": 15, "options": []}, {"id": 11, "name": "Enoki Mushrooms", "category": "Add-ons", "price": 5, "options": []}, {"id": 12, "name": "Vermicelli", "category": "Add-ons", "price": 5, "options": []}, {"id": 13, "name": "Mama Noodles", "category": "Add-ons", "price": 5, "options": []}, {"id": 14, "name": "Cabbage", "category": "Add-ons", "price": 5, "options": []}, {"id": 15, "name": "Morning Glory", "category": "Add-ons", "price": 5, "options": []}, {"id": 16, "name": "Spring Onion", "category": "Add-ons", "price": 5, "options": []}, {"id": 17, "name": "Lettuce", "category": "Add-ons", "price": 5, "options": []}, {"id": 18, "name": "Carrot", "category": "Add-ons", "price": 5, "options": []}, {"id": 19, "name": "Egg x 2", "category": "Add-ons", "price": 5, "options": []}, {"id": 20, "name": "Water", "category": "Drinks", "price": 3, "options": []}, {"id": 21, "name": "Coke", "category": "Drinks", "price": 5, "options": []}, {"id": 22, "name": "Pepsi", "category": "Drinks", "price": 5, "options": []}, {"id": 23, "name": "Thai Milk Tea", "category": "Drinks", "price": 7, "options": ["Less ice", "No ice", "Less sugar"]}, {"id": 24, "name": "Apple Juice", "category": "Drinks", "price": 7, "options": []}, {"id": 25, "name": "Apple Sparkling", "category": "Drinks", "price": 7, "options": []}, {"id": 26, "name": "Roselle Juice", "category": "Drinks", "price": 7, "options": []}, {"id": 27, "name": "Chrysanthemum Drink", "category": "Drinks", "price": 7, "options": []}, {"id": 28, "name": "Cabernet Sauvignon", "category": "Red Wine", "price": 45, "options": []}, {"id": 29, "name": "Shiraz", "category": "Red Wine", "price": 55, "options": []}, {"id": 30, "name": "Merlot", "category": "Red Wine", "price": 45, "options": []}, {"id": 31, "name": "Cabernet", "category": "Red Wine", "price": 45, "options": []}, {"id": 32, "name": "Riesling Desert", "category": "White Wine", "price": 55, "options": []}, {"id": 33, "name": "Pinot Gris", "category": "White Wine", "price": 45, "options": []}, {"id": 34, "name": "Rose", "category": "White Wine", "price": 45, "options": []}, {"id": 35, "name": "Singha Beer", "category": "Beer", "price": 10, "options": []}, {"id": 36, "name": "Corona Beer", "category": "Beer", "price": 10, "options": []}, {"id": 37, "name": "VB Beer", "category": "Beer", "price": 10, "options": []}, {"id": 38, "name": "Heineken Beer", "category": "Beer", "price": 10, "options": []}, {"id": 39, "name": "Beer Lao", "category": "Beer", "price": 10, "options": []}, {"id": 40, "name": "Hanuman Beer", "category": "Beer", "price": 10, "options": []}];
let settings=JSON.parse(localStorage.getItem('ammy_v3_settings'))||{businessName:'Ammy Bangkok Restaurant',abn:'',address:'15 Buckingham Ave, Springvale VIC 3171',phone:'03 95611111 / 0439 505 555',taxRate:10,tableCount:20,receiptFooter:'Thank you. Please come again!'};
let staff=JSON.parse(localStorage.getItem('ammy_v3_staff'))||[{id:1,name:'Admin',pin:'1234',role:'Admin'},{id:2,name:'Cashier',pin:'1111',role:'Cashier'},{id:3,name:'Kitchen',pin:'2222',role:'Kitchen'}];
let menu=JSON.parse(localStorage.getItem('ammy_v3_menu'))||DEFAULT_MENU,orders=JSON.parse(localStorage.getItem('ammy_v3_orders'))||[],sales=JSON.parse(localStorage.getItem('ammy_v3_sales'))||[];
function menuImageFor(item){
    if(item?.image)return item.image;
    let c=(item?.category||'').toLowerCase();
    if(c.includes('buffet'))return 'assets/khanom-jeen-buffet.png';
    if(c.includes('hot pot')||c.includes('add-ons'))return 'assets/hotpot-menu.png';
    if(c.includes('drink'))return 'assets/drinks-menu.png';
    if(c.includes('wine')||c.includes('beer'))return 'assets/wine-beer-menu.png';
    return 'assets/logo.png';
}
function normaliseMenuImages(){
    menu=menu.map(item=>({...item,image:menuImageFor(item)}));
}
normaliseMenuImages();

let currentStaff=null,currentOrderId=null,selectedCategory='All',lastReceipt='';
function saveAll(){localStorage.setItem('ammy_v3_settings',JSON.stringify(settings));localStorage.setItem('ammy_v3_staff',JSON.stringify(staff));localStorage.setItem('ammy_v3_menu',JSON.stringify(menu));localStorage.setItem('ammy_v3_orders',JSON.stringify(orders));localStorage.setItem('ammy_v3_sales',JSON.stringify(sales));}
function money(n){return '$'+Number(n||0).toFixed(2)} function parseOptionPrice(o){let m=String(o).match(/\+(\d+(\.\d+)?)/);return m?Number(m[1]):0}
function escapeHtml(v){return String(v??'').replace(/[&<>\"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;'}[c]))}
function escapeJs(v){return String(v??'').replace(/\\/g,'\\\\').replace(/'/g,"\\'").replace(/\n/g,' ')}
function login(){let pin=document.getElementById('pinInput').value,found=staff.find(s=>s.pin===pin);if(!found)return alert('Wrong PIN');currentStaff=found;loginScreen.classList.add('hidden');app.classList.remove('hidden');staffInfo.innerHTML=`Logged in:<br><b>${found.name}</b><br>${found.role}`;showPage(found.role==='Kitchen'?'kitchen':'dashboard')}
function logout(){location.reload()} function showPage(id){document.querySelectorAll('.page').forEach(p=>p.classList.add('hidden'));document.getElementById(id).classList.remove('hidden');renderAll()}
function renderAll(){renderDashboard();renderTables();renderCategories();renderProducts();renderOrder();renderKitchen();renderReports();renderStaff();renderSettings();renderMenuManager()}
function createOrder(type='Dine In',tableNo=null){orders.push({id:Date.now(),type,tableNo,customerName:'',items:[],note:'',discount:0,status:'Open',kitchenStatus:'Not Sent',createdAt:new Date().toLocaleString(),staff:currentStaff?.name||'Staff'});currentOrderId=orders[orders.length-1].id;saveAll();showPage('pos')}
function getOrder(){return orders.find(o=>o.id===currentOrderId)} function tableOrder(t){return orders.find(o=>o.tableNo===t&&o.status==='Open')} function openTable(t){let e=tableOrder(t);if(e){currentOrderId=e.id;showPage('pos')}else createOrder('Dine In',t)} function newTakeawayOrder(){createOrder('Takeaway',null)}
function renderTables(){let h='';for(let i=1;i<=settings.tableCount;i++){let o=tableOrder(i);h+=`<div class="table-card ${o?'open':''}" onclick="openTable(${i})"><b>Table ${i}</b><br>${o?`Open<br>${money(calcTotals(o).total)}`:'Available'}</div>`}tableGrid.innerHTML=h}
function clearCurrentOrder(){createOrder(orderType?.value||'Dine In',null)} function updateOrderType(){let o=getOrder();if(!o)return;o.type=orderType.value;if(o.type!=='Dine In')o.tableNo=null;saveAll();renderOrder()} function updateCustomerName(){let o=getOrder();if(o){o.customerName=customerName.value;saveAll()}} function updateOrderNote(){let o=getOrder();if(o){o.note=orderNote.value;saveAll()}}
function updateDiscount(){let o=getOrder();if(!o)return;o.discount=Number(discountAmount.value||0);saveAll();renderOrder()} function applyTenPercent(){let o=getOrder();if(!o)return;o.discount=Number((calcTotals(o).subtotal*.1).toFixed(2));discountAmount.value=o.discount;saveAll();renderOrder()}
function getMenuCategories(){return ['All',...Array.from(new Set(menu.map(m=>m.category).filter(Boolean))).sort()]}
function renderCategories(){let cats=getMenuCategories();if(!cats.includes(selectedCategory))selectedCategory='All';categoryTabs.innerHTML=cats.map(c=>`<button class="${selectedCategory===c?'active':''}" onclick="selectedCategory='${escapeJs(c)}';renderProducts()">${c}</button>`).join('')}
function renderProducts(){let q=(searchBox?.value||'').toLowerCase(),list=selectedCategory==='All'?menu:menu.filter(m=>m.category===selectedCategory);if(q)list=list.filter(m=>(m.name+m.category).toLowerCase().includes(q));productGrid.innerHTML=list.map(p=>`<div class="product-card" onclick="addItem(${p.id})"><div class="product-photo-wrap"><img class="product-image" src="${menuImageFor(p)}" alt="${p.name}" onerror="this.onerror=null;this.src='assets/logo.png';"><div class="product-top">${p.category}</div></div><div class="product-content"><b>${p.name}</b><br><small>${(p.options||[]).slice(0,2).join(' · ')}</small><div class="product-price">${money(p.price)}</div><div class="add-label">Tap to Add</div></div></div>`).join('')}
function addItem(id){let o=getOrder();if(!o){createOrder();o=getOrder()}let p=menu.find(x=>x.id===id);o.items.push({lineId:Date.now()+Math.random(),menuId:p.id,name:p.name,basePrice:p.price,qty:1,selectedOptions:[]});saveAll();renderOrder()}
function changeQty(id,d){let o=getOrder(),it=o?.items.find(i=>i.lineId==id);if(!it)return;it.qty+=d;if(it.qty<=0)o.items=o.items.filter(i=>i.lineId!=id);saveAll();renderOrder()} function toggleOption(id,opt){let it=getOrder()?.items.find(i=>i.lineId==id);if(!it)return;it.selectedOptions=it.selectedOptions.includes(opt)?it.selectedOptions.filter(x=>x!==opt):[...it.selectedOptions,opt];saveAll();renderOrder()}
function lineTotal(i){return(i.basePrice+i.selectedOptions.reduce((s,o)=>s+parseOptionPrice(o),0))*i.qty} function calcTotals(o){let subtotal=o.items.reduce((s,i)=>s+lineTotal(i),0),discount=Number(o.discount||0),total=Math.max(0,subtotal-discount),tax=total-(total/(1+(settings.taxRate/100)));return{subtotal,discount,tax,total}}
function renderOrder(){let o=getOrder();if(!o){currentOrderLabel.textContent='No order selected';cartItems.innerHTML='<p>No order selected.</p>';return}currentOrderLabel.textContent=`${o.type}${o.tableNo?' - Table '+o.tableNo:''} | ${o.kitchenStatus}`;orderType.value=o.type;customerName.value=o.customerName||'';orderNote.value=o.note||'';discountAmount.value=o.discount||'';cartItems.innerHTML=o.items.length?o.items.map(it=>{let p=menu.find(m=>m.id===it.menuId)||{options:[]};return`<div class="cart-item"><div class="cart-row"><div><b>${it.name}</b><br>${money(it.basePrice)} x ${it.qty} = ${money(lineTotal(it))}</div><button onclick="changeQty(${it.lineId},-1)">-</button><button onclick="changeQty(${it.lineId},1)">+</button></div><div class="options">${(p.options||[]).map(opt=>`<button class="${it.selectedOptions.includes(opt)?'active':''}" onclick="toggleOption(${it.lineId},'${opt.replaceAll("'","\\'")}')">${opt}</button>`).join('')}</div>${it.selectedOptions.length?'<small>Options: '+it.selectedOptions.join(', ')+'</small>':''}</div>`}).join(''):'<p>No items yet.</p>';let t=calcTotals(o);subtotal.textContent=money(t.subtotal);tax.textContent=money(t.tax);discountText.textContent=money(t.discount);total.textContent=money(t.total);change.textContent=money(Math.max(0,Number(cashReceived.value||0)-t.total))}
function sendToKitchen(){let o=getOrder();if(!o||!o.items.length)return alert('No items to send');o.kitchenStatus='New';o.sentAt=new Date().toLocaleTimeString();saveAll();renderAll();alert('Order sent to kitchen')}
function renderKitchen(){
  const now = Date.now();

  // Show New, Cooking, Ready orders.
  // Also show Served orders for 15 minutes before hiding.
  const list = orders.filter(o => {
    if (o.status !== 'Open') return false;
    if (o.kitchenStatus === 'Not Sent') return false;
    if (o.kitchenStatus === 'Served') {
      return o.servedAt && (now - o.servedAt < 15 * 60 * 1000);
    }
    return true;
  });

  kitchenOrders.innerHTML = list.length ? list.map(o => {
    const servedNote = o.kitchenStatus === 'Served'
      ? '<p class="served-note"><b>Served:</b> This will hide automatically after 15 minutes.</p>'
      : '';

    return `<div class="kitchen-card ${o.kitchenStatus.toLowerCase()}">
      <h3>${o.type}${o.tableNo ? ' - Table ' + o.tableNo : ''}</h3>
      <p><b>Status:</b> ${o.kitchenStatus}</p>
      <p><b>Time:</b> ${o.sentAt || o.createdAt}</p>
      <ul>${o.items.map(i => `<li><b>${i.qty}x ${i.name}</b>${i.selectedOptions.length ? '<br><small>' + i.selectedOptions.join(', ') + '</small>' : ''}</li>`).join('')}</ul>
      ${o.note ? '<p><b>Note:</b> ' + o.note + '</p>' : ''}
      ${servedNote}
      <button onclick="setKitchenStatus(${o.id},'Cooking')">Cooking</button>
      <button onclick="setKitchenStatus(${o.id},'Ready')">Ready</button>
      <button onclick="setKitchenStatus(${o.id},'Served')">Served</button>
    </div>`;
  }).join('') : '<p>No kitchen orders.</p>';
}
function setKitchenStatus(id,status){
  const o = orders.find(x => x.id === id);
  if (!o) return;

  o.kitchenStatus = status;

  if (status === 'Served') {
    o.servedAt = Date.now();
  } else {
    delete o.servedAt;
  }

  saveAll();
  renderAll();
}
function completePayment(){let o=getOrder();if(!o||!o.items.length)return alert('No items in order');let sale={...o,paidAt:new Date().toLocaleString(),payment:paymentMethod.value,totals:calcTotals(o)};sales.push(sale);orders=orders.filter(x=>x.id!==o.id);currentOrderId=null;lastReceipt=buildReceipt(sale);saveAll();renderAll();receipt.innerHTML=lastReceipt;alert('Payment completed')}
function voidOrder(){let o=getOrder();if(!o)return;if(confirm('Void means cancel/delete this unpaid order. Continue?')){orders=orders.filter(x=>x.id!==o.id);currentOrderId=null;saveAll();showPage('tables')}}
function buildReceipt(s){let t=s.totals;return`<h3>${settings.businessName}</h3><p>${settings.address}<br>${settings.phone}</p><p>${s.paidAt}<br>${s.type}${s.tableNo?' Table '+s.tableNo:''}<br>Staff: ${s.staff}</p><hr>${s.items.map(i=>`<div>${i.qty}x ${i.name}<span style="float:right">${money(lineTotal(i))}</span><br><small>${i.selectedOptions.join(', ')}</small></div>`).join('')}<hr><div>Subtotal <span style="float:right">${money(t.subtotal)}</span></div><div>Discount <span style="float:right">${money(t.discount)}</span></div><div>GST included <span style="float:right">${money(t.tax)}</span></div><h3>Total <span style="float:right">${money(t.total)}</span></h3><p>Payment: ${s.payment}<br><small>Prices include GST</small></p><hr><p>${settings.receiptFooter}</p>`}
function printReceipt(){if(!lastReceipt&&sales.length)lastReceipt=buildReceipt(sales[sales.length-1]);if(!lastReceipt)return alert('No receipt');receipt.innerHTML=lastReceipt;window.print()}
function addStaff(){if(!sName.value||!sPin.value)return alert('Enter staff name and PIN');staff.push({id:Date.now(),name:sName.value,pin:sPin.value,role:sRole.value});saveAll();renderStaff()} function renderStaff(){staffTable.innerHTML=staff.map(s=>`<tr><td>${s.name}</td><td>${s.pin}</td><td>${s.role}</td><td><button class="danger" onclick="deleteStaff(${s.id})">Delete</button></td></tr>`).join('')} function deleteStaff(id){if(staff.length<=1)return;staff=staff.filter(s=>s.id!==id);saveAll();renderStaff()}
function renderSettings(){['businessName','abn','address','phone','taxRate','tableCount','receiptFooter'].forEach(id=>{let el=document.getElementById(id);if(el)el.value=settings[id]||''})} function saveSettings(){settings={businessName:businessName.value,abn:abn.value,address:address.value,phone:phone.value,taxRate:Number(taxRate.value||0),tableCount:Number(tableCount.value||20),receiptFooter:receiptFooter.value};saveAll();alert('Settings saved');renderAll()}
function renderDashboard(){let today=new Date().toLocaleDateString(),todays=sales.filter(s=>new Date(s.paidAt).toLocaleDateString()===today);dashSales.textContent=money(todays.reduce((a,s)=>a+s.totals.total,0));dashOrders.textContent=todays.length;dashOpenTables.textContent=orders.filter(o=>o.tableNo).length;dashKitchen.textContent=orders.filter(o=>o.kitchenStatus!=='Not Sent'&&o.kitchenStatus!=='Served').length;let c={};sales.forEach(s=>s.items.forEach(i=>c[i.name]=(c[i.name]||0)+i.qty));bestSellerTable.innerHTML=Object.entries(c).sort((a,b)=>b[1]-a[1]).slice(0,10).map(([n,q])=>`<tr><td>${n}</td><td>${q}</td></tr>`).join('')||'<tr><td colspan=2>No sales yet</td></tr>'}
function renderReports(){let total=sales.reduce((a,s)=>a+s.totals.total,0),cash=sales.filter(s=>s.payment==='Cash').reduce((a,s)=>a+s.totals.total,0),card=sales.filter(s=>s.payment==='Card/EFTPOS').reduce((a,s)=>a+s.totals.total,0);reportSales.textContent=money(total);reportOrders.textContent=sales.length;reportCash.textContent=money(cash);reportCard.textContent=money(card);salesTable.innerHTML=sales.slice().reverse().map(s=>`<tr><td>${s.paidAt}</td><td>${s.type}${s.tableNo?' Table '+s.tableNo:''}</td><td>${s.staff}</td><td>${s.payment}</td><td>${money(s.totals.total)}</td></tr>`).join('')}
function exportSales(){let rows=[['Date','Order','Staff','Payment','Items','Total'],...sales.map(s=>[s.paidAt,s.type+(s.tableNo?' Table '+s.tableNo:''),s.staff,s.payment,s.items.map(i=>i.qty+'x '+i.name).join('; '),s.totals.total])];let csv=rows.map(r=>r.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\n');let blob=new Blob([csv],{type:'text/csv'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='ammy-pos-sales.csv';a.click()}
function clearSales(){if(confirm('Clear sales history?')){sales=[];saveAll();renderAll()}} function printEndOfDay(){let total=sales.reduce((a,s)=>a+s.totals.total,0),tax=sales.reduce((a,s)=>a+s.totals.tax,0);lastReceipt=`<h3>${settings.businessName}</h3><h4>End of Day</h4><p>${new Date().toLocaleString()}</p><hr><p>Orders: ${sales.length}</p><p>Sales: ${money(total)}</p><p>GST included: ${money(tax)}</p>`;receipt.innerHTML=lastReceipt;window.print()}


// v3.4 Menu Manager: add/edit/delete menu items and upload images with auto-save.
let pendingMenuImage='';
function nextMenuId(){return menu.reduce((max,item)=>Math.max(max,Number(item.id)||0),0)+1}
function updateCategoryDatalist(){
  const el=document.getElementById('categoryList');
  if(!el)return;
  el.innerHTML=Array.from(new Set(menu.map(m=>m.category).filter(Boolean))).sort().map(c=>`<option value="${escapeHtml(c)}"></option>`).join('');
}
function startNewMenuItem(){
  const idEl=document.getElementById('menuEditId');
  if(!idEl)return;
  idEl.value='';menuName.value='';menuCategory.value='';menuPrice.value='';menuOptions.value='';pendingMenuImage='';menuImageUpload.value='';menuImagePreview.src='assets/logo.png';
}
function editMenuItem(id){
  const item=menu.find(m=>Number(m.id)===Number(id));
  if(!item)return;
  menuEditId.value=item.id;menuName.value=item.name||'';menuCategory.value=item.category||'';menuPrice.value=item.price||0;menuOptions.value=(item.options||[]).join('\n');pendingMenuImage=item.image||menuImageFor(item);menuImageUpload.value='';menuImagePreview.src=pendingMenuImage||'assets/logo.png';
  document.getElementById('settings').scrollIntoView({behavior:'smooth',block:'start'});
}
function handleMenuImageUpload(event){
  const file=event.target.files&&event.target.files[0];
  if(!file)return;
  if(!file.type.startsWith('image/'))return alert('Please choose an image file.');
  const reader=new FileReader();
  reader.onload=e=>{
    const img=new Image();
    img.onload=()=>{
      const max=700;
      let w=img.width,h=img.height;
      if(w>h&&w>max){h=Math.round(h*max/w);w=max}else if(h>=w&&h>max){w=Math.round(w*max/h);h=max}
      const canvas=document.createElement('canvas');
      canvas.width=w;canvas.height=h;
      canvas.getContext('2d').drawImage(img,0,0,w,h);
      pendingMenuImage=canvas.toDataURL('image/jpeg',0.82);
      menuImagePreview.src=pendingMenuImage;
    };
    img.src=e.target.result;
  };
  reader.readAsDataURL(file);
}
function saveMenuItem(){
  const name=(menuName.value||'').trim();
  const category=(menuCategory.value||'').trim();
  const price=Number(menuPrice.value||0);
  if(!name)return alert('Please enter item name.');
  if(!category)return alert('Please enter category.');
  const options=(menuOptions.value||'').split('\n').map(x=>x.trim()).filter(Boolean);
  const id=menuEditId.value?Number(menuEditId.value):nextMenuId();
  const existing=menu.find(m=>Number(m.id)===id);
  const image=pendingMenuImage || (existing?existing.image:'') || menuImageFor({category});
  const item={id,name,category,price,options,image};
  if(existing){Object.assign(existing,item)}else{menu.push(item)}
  saveAll();renderAll();editMenuItem(id);alert('Menu item saved.');
}
function deleteMenuItem(id){
  const item=menu.find(m=>Number(m.id)===Number(id));
  if(!item)return;
  if(!confirm('Delete '+item.name+' from menu?'))return;
  menu=menu.filter(m=>Number(m.id)!==Number(id));
  saveAll();renderAll();startNewMenuItem();
}
function resetDefaultMenu(){
  if(!confirm('Reset menu back to the original default menu? This will remove your edited menu items and uploaded photos.'))return;
  menu=DEFAULT_MENU.map(item=>({...item,image:menuImageFor(item)}));
  saveAll();renderAll();startNewMenuItem();alert('Menu reset to default.');
}
function renderMenuManager(){
  if(!document.getElementById('menuManagerList'))return;
  updateCategoryDatalist();
  const q=(document.getElementById('menuManagerSearch')?.value||'').toLowerCase();
  const list=q?menu.filter(m=>(m.name+' '+m.category).toLowerCase().includes(q)):menu;
  menuManagerList.innerHTML=list.length?list.map(item=>`<div class="menu-admin-card"><img src="${menuImageFor(item)}" onerror="this.onerror=null;this.src='assets/logo.png';" alt="${escapeHtml(item.name)}"><div class="menu-admin-body"><b>${escapeHtml(item.name)}</b><div class="menu-admin-meta"><span>${escapeHtml(item.category)}</span><strong>${money(item.price)}</strong></div><small>${escapeHtml((item.options||[]).slice(0,2).join(' · '))}</small><div class="menu-admin-actions"><button onclick="editMenuItem(${item.id})">Edit</button><button class="danger" onclick="deleteMenuItem(${item.id})">Delete</button></div></div></div>`).join(''):'<div class="menu-empty">No menu items found.</div>';
}
