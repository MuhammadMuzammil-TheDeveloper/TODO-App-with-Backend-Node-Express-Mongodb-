const authCheck =  (async () => {
  const userId = localStorage.getItem('userID')
  if(!userId){
    return window.location.replace("./login.html")
  }
//   cosnt 
})()
