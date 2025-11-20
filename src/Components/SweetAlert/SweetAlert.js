import Swal from "sweetalert2";

const InstallAlert =(title) => {
  Swal.fire({
        title: `${title} Successfully Install`,
        customClass: {
          popup: "popup-style",
          title: "title-style",
        },
      });
}

const UninstallAlert =(title) => {
  Swal.fire({
        title: `${title} Successfully Uninstall`,
        customClass: {
          popup: "popup-style",
          title: "title-style",
        },
      });
}


export {InstallAlert, UninstallAlert}