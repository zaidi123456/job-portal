export function getUser() {

  if (typeof window === "undefined") {
    return null;
  }


  const token = localStorage.getItem("token");


  if (!token) {
    return null;
  }


  return token;

}