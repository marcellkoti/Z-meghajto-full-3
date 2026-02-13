

  function beolvas() {
      var x = document.getElementsByName("nev")[0].value;
      var y = document.getElementsByName("jelsz")[0].value;


      document.getElementById("eredmeny").innerHTML = "Név: " + x + "<br>";
      document.getElementById("eredmeny").innerHTML += "Jelszó: " + y + "<br>";
  }
