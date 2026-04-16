$(function() { // Makes sure that your function is called once all the DOM elements of the page are ready to be used.
    
    // Called function to update the name, happiness, and weight of our pet in our HTML
    checkAndUpdatePetInfoInHtml();
  
    // When each button is clicked, it will "call" function for that button (functions are below)
    $('.treat-button').click(clickedTreatButton);
    $('.play-button').click(clickedPlayButton);
    $('.exercise-button').click(clickedExerciseButton);
    $('.bathe-button').click(clickedBatheButton);
  

  
    
  })
  
    // Add a variable "pet_info" equal to a object with the name (string), weight (number), and happiness (number) of your pet
    var pet_info = {name:"Sir Beerus", weight:1000, happiness:100};
  
    function clickedTreatButton() {
      // Increase pet happiness
      pet_info['happiness'] +=5;
      
      // Increase pet weight
      pet_info['weight'] +=1;
      checkAndUpdatePetInfoInHtml();
       animatePet('bounce');
      showPetMessage("WOW WOW WOW! SIR BEERUS WANTS MORE TREATS! 😋");
    }
    
    function clickedPlayButton() {
      // Increase pet happiness
      pet_info['happiness'] +=10;
      
      // Decrease pet weight
      pet_info['weight'] -=1;
      checkAndUpdatePetInfoInHtml();
       animatePet('bounce');
      showPetMessage("WOW WOW WOW! SIR BEERUS IS PLAYING! 😄");
    }
    
    function clickedExerciseButton() {
      // Decrease pet happiness
      pet_info['happiness'] -=3;
      // Decrease pet weight
      pet_info['weight'] -=2;
      checkAndUpdatePetInfoInHtml();
      animatePet('shake');
      showPetMessage("UGHHHH! THE HIGHNESS SIR BEERUS IS EXERCISING!? 🏃‍♂️");
    }
     function clickedBatheButton() {
      // decrease pet happiness
      pet_info['happiness'] -=3;
      animatePet('spin');
      showPetMessage("UGHHH! SIR BEERUS NEVER NEEDS A BATH! 🛁");

      checkAndUpdatePetInfoInHtml();
    }
  
    function checkAndUpdatePetInfoInHtml() {
      checkWeightAndHappinessBeforeUpdating();  
      updatePetInfoInHtml();
    }

    function showPetMessage(message) {
   
    // .show() - jQuery method that makes the hidden element visible
    $('.pet-message').show();
    $('.pet-message').text(message);
    setTimeout(function() {
    // .hide() - jQuery method that hides the element from the page
      $('.pet-message').hide();
    }, 5000);
}

  function animatePet(animationClass) {
    // .addClass() adds the animation class to trigger the CSS animation
    $('.pet-image').addClass(animationClass);
    
    // Remove the class after animation finishes so it can be triggered again
    setTimeout(function() {
        // .removeClass() removes the animation class after 500ms
        $('.pet-image').removeClass(animationClass);
    }, 500);
  }
    
    function checkWeightAndHappinessBeforeUpdating() {
      // Add conditional so if weight is lower than zero.
      if (pet_info['weight'] <0) {
        pet_info['weight']=0;
      }
      if (pet_info['happiness'] <0) {
        pet_info['happiness']=0;
      }
    }
    
    // Updates your HTML with the current values in your pet_info object
    function updatePetInfoInHtml() {
      $('.name').text(pet_info['name']);
      $('.weight').text(pet_info['weight']);
      $('.happiness').text(pet_info['happiness']);
      var maxHappiness = 200;
      var barWidth = Math.min((pet_info['happiness'] / maxHappiness) * 200, 200);
      // .width() - jQuery method that dynamically sets the width of an element
      $('.happiness-bar').width(barWidth);
    }
  