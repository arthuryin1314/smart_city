import {MapTheme} from '@antv/l7';
export const useControl = (scene) => {
  const controls = {};

  controls.mapTheme = new MapTheme({
    position: "rightcenter", 
    options: [
      {
        text:"navigation-day-v1",
        value: "mapbox://styles/mapbox/navigation-day-v1",
        image: "/src/assets/themes/navigation-day-v1.png"
      },
      {
        text:"satellite-streets-v12",
        value: "mapbox://styles/mapbox/satellite-streets-v12",
        image: "/src/assets/themes/satellite-streets-v12.png"
      },
      {
        text:"satellite-v9",
        value: "mapbox://styles/mapbox/satellite-v9",
        image: "/src/assets/themes/satellite-v9.png"
      },
      {
        text:"defalut",
        value:"mapbox://styles/mapbox/dark-v11"
      }
    ]
  });
  // 循环添加所有控件
  for (const key in controls) {
    scene.addControl(controls[key]);
  }
};
