import { RoadLogistics, SeaLogistics } from "./concrete-creators";
const roadLogistics = new RoadLogistics();
roadLogistics.planDelivery();

const seaLogistics = new SeaLogistics();
seaLogistics.planDelivery();
