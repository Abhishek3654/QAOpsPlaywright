Feature: Ecommerce validation
  
  Scenario: Placing the order
      Given the login to Ecommerce application with "abhishek7512@gmailcom" and "Abhishek#7512"
      When Add "ZARA COAT 3" to cart
      And verify "ZARA COAT 3" is displayed in the cart
      Then the verify order in present in the orderhistory page