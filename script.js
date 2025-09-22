function printedSong() {
       console.log("Twinkle, twinkle, little star,\n");
       console.log("How I wonder what you are! \n");

       console.log("Up above the world so high, \n");
       console.log("Like a diamond in the sky. \n");

       console.log("Twinkle, twinkle, little star, \n");
       console.log("How I wonder what you are! \n");
};

 function refrain() {
       console.log("Twinkle, twinkle, little star,");
       console.log("How I wonder what you are!");
   };

   function song() {
       refrain();
       console.log("Up above the world so high,");
       console.log("Like a diamond in the sky.");
       refrain();
   };

   song();

    function refactoredRefrain() {
       return "Twinkle, twinkle, little star,\nHow I wonder what you are!";
   };

   function refactoredSong() {
       console.log(refrain());
       console.log("Up above the world so high,");
       console.log("Like a diamond in the sky.");
       console.log(refrain());
   };

   refactoredSong();