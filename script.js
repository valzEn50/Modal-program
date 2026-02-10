const modalBtn = document.querySelector('.modal-btn');
const modalWrapper = document.querySelector('.modal-wrapper');
const modalContent = document.querySelector('.modal-content');
const acctNum = document.querySelector('.acct-num');
const cancel = document.querySelector('.cancel');
const accept = document.querySelector('.accept');

modalBtn.addEventListener('click', ()=>{
  modalContent.classList.remove('slide-out')
  modalWrapper.classList.toggle('display-none')
})


cancel.addEventListener('click', ()=>{
  modalContent.classList.add('slide-out')
  setTimeout(()=>{
    modalWrapper.classList.toggle('display-none')
    acctNum.value = "";
  }, 550)
})