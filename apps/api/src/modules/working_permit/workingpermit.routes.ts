import { authenticate } from "@/middleware/authenticate.middleware";
import { authorize } from "@/middleware/authorize.middleware";
import { Router } from "express";
import * as workingController from './workingpermit.controller';
import { uploadWorkingPermitAttachment } from "@/middleware/uploadAttachement";



const router = Router();



router.use(authenticate);

router.post(
  "/add-working-permit",
  authorize({ roles: ["COORDINATOR", "CHECKER","USER","TROUBLESHOOTER"] }),
  uploadWorkingPermitAttachment.array("attachments", 5),
  workingController.createRequestController
);
router.get("/next-reference",authenticate,workingController.getNextReferenceController);
router.get("/department-branch-list",authenticate,workingController.getDepartmentBranchesController);
router.get("/display-working-permit",authorize({roles:["COORDINATOR","ADMIN","CHECKER","FIRST_APPROVER","FINAL_APPROVER","TROUBLESHOOTER","USER"]}),authenticate,workingController.getWorkingPermitController);
router.get("/worker-list",authenticate,authorize({ roles: ["COORDINATOR", "ADMIN","CHECKER","FIRST_APPROVER","FINAL_APPROVER","TROUBLESHOOTER","USER"] }),workingController.getWorkerListController);
router.get(
  "/:permitId/attachments/:attachmentId",
  authorize({
    roles: [
      "ADMIN",
      "COORDINATOR",
      "CHECKER",
      "FIRST_APPROVER",
      "FINAL_APPROVER",
      "TROUBLESHOOTER",
      "BRANCH",
      "USER"
    ],
  }),
  workingController.viewAttachmentController
);
router.patch(
  "/:id",
  authenticate,
  uploadWorkingPermitAttachment.array("attachments", 5),
  workingController.updateWorkingPermitController
);
router.post(
  "/:id/remarks",
  authorize({
    roles: ["TROUBLESHOOTER"],
  }),
  workingController.addWorkingPermitRemarkController
);

router.get("/get-request-type",workingController.getAllRequestTypesController);
router.post(
  "/check-duplicate",
  authorize({
    roles: ["COORDINATOR", "CHECKER","USER","TROUBLESHOOTER"],
  }),
  workingController.checkDuplicateWorkingPermitController
);

//Kim 
router.get("/my-approved-permit", workingController.getMyApprovedPermitController);


export default router; 