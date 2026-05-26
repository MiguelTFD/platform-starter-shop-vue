import type { Router } from "vue-router";

const registerGlobalGuards = (router: Router): void => {
  router.beforeEach((_to, _from) => {
    return true;
  });
};

export default registerGlobalGuards;
