const minusButton = document.querySelector('.js-minus');
const numberButton = document.querySelector('.js-number');
const addButton = document.querySelector('.js-add');

const investmentSpan = document.querySelector('.js-investment');
const investmentRol = document.querySelector('.js-investment-rol');

const baseInvestment = 20000;
const baseInvestmentRol = 24000;

let count = 1;

function updateDisplay() {
  numberButton.innerHTML = count;

  const newInvestment = count * baseInvestment;

  const newInvestmentRol = count * baseInvestmentRol;
// we group the calculations here so that when we are replacing it with innerHTML it will be redable ... we can make it   investmentSpan.innerHTML = (count * baseInvestment).toLocaleString(); .. (it looks too long this way.)

  investmentSpan.innerHTML = newInvestment.toLocaleString(); 
  investmentRol.innerHTML = newInvestmentRol.toLocaleString();
}

// used arrow function on add
addButton.addEventListener( 'click', () => {count = count + 1;
updateDisplay();
});

//used normal function on the minus
minusButton.addEventListener( 'click', function(){
  if (count > 1){
    count = count - 1;
  updateDisplay();
  } 
  });

  let containHTML = '';
  containHTML += `
  <div class="container">
        <div class="information-phase">
          <h1>INFORMATION</h1>
          <p class="information-para">Carefully fill in the form with the following instructions.</p>
          <p>
            1. Fill all inputs filled in Block format.
          </p>
          <p>
            2. Applicants outside nigeria should kindly include their country code.
          </p>
          <p>
            3. Your email must be a functional and active mail.
          </p>
          <p>
            4. We ask for your bank details for easy desemination of funds after the ROI date.
          </p>
          <p>
            5. Your Private information is safe with us.
          </p>
    
        </div>
    
        <div class="register-phase">
          <h1>REGISTER FORM</h1>
    
        <div class="details-phase">
          <div class="input-phase">
              <p>First Name</p>
            <input type="text">
          </div>
          <div class="input-phase">
            <p>Last Name</p>
            <input type="text">
          </div>
          <div class="input-phase">
            <p>Your Email</p>
            <input type="email">
          </div>
          <div class="input-phase">
            <p>Phone Number</p>
            <input type="number">
          </div>
          <div class="input-phase">
            <p>Address</p>
            <input type="text">
          </div>
          <div class="input-phase">
            <p>Bank Name</p>
            <input type="text">
          </div>
          <div class="input-phase">
            <p>Account Number</p>
            <input type="number">
          </div>
          <div class="input-phase">
            <p>Account Name</p>
            <input type="text">
          </div>
          <div class="input-phase">
            <p>Amount to invest</p>
            <input type="number">
          </div>
            </div>
            
          <div class="agreement-phase">
            <input type="checkbox">
            <p class="i-agree">I agree to the <span>Terms and Conditions</span></p>
          </div>
          <a href="./thankyou.html">
          <button class="submit-button js-submit">Submit</button>
         </a>

         
        </div>
        
      </div>
  `

  document.querySelector('.js-container')
  .innerHTML = containHTML




// const form = document.querySelector('.js-details');
// const submitBtn = document.querySelector('.js-submit');
// const inputs = form.querySelectorAll('input[required]')

// function checkForm() {
//   const allFilled = Array.from(inputs).every(inputs.value.trim()!== '');
//   const agreed = document.querySelector('agree').Checked;
//   submitBtn.ariaDisabled =! (allFilled && agreed);
  
// }

// inputs.forEach(inputs.addEventListener('inputs', checkForm))
