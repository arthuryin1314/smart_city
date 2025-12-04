import instance from "./index";

instance({
  url: "/fly_end",
  method: "get",
});

class Request {
  static getFlyEnd() {
    return instance({
      url: "/fly_end",
      method: "get",
    });
  }
  static getFlyPath() {
    return instance({
      url: "/fly_path",
      method: "get",
    });
  }
  static getWuhanBridge() {
    return instance({
      url: "/Wuhan_bridge",
      method: "get",
    });
  }
  static getWuhanBuildings() {
    return instance({
      url: "/Wuhan_Buildings",
      method: "get",
    });
  }
  static getWuhanEvents() {
    return instance({
      url: "/Wuhan_events",
      method: "get",
    });
  }
  static getWuhanRoads() {
    return instance({
      url: "/Wuhan_roads",
      method: "get",
    });
  }
}

export default Request;