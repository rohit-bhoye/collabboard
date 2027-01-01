export const resizeRectangle = (
    activeHandle,
    element,
    oldRight,
    oldBottom,
    oldLeft,
    oldTop,
    x,
    y,
) => {
    if (activeHandle === "isTopLeft") {
        let width = oldRight - x;
        let height = oldBottom - y;
        let updatedX = x;
        let updatedY = y;

        if (width >= 0 && width < 15) {
            width = 15;
            updatedX = oldRight - width;
        }

        if (width < 0 && width > -15) {
            width = -15;
        }

        if (width < 0) {
            width = Math.abs(width);
            updatedX = oldRight;
        }

        if (height >= 0 && height < 15) {
            height = 15;
            updatedY = oldBottom - height;
        }

        if (height < 0 && height > -15) {
            height = -15;
        }

        if (height < 0) {
            height = Math.abs(height);
            updatedY = oldBottom;
        }
        return {
            ...element,
            x: updatedX,
            y: updatedY,
            width: width,
            height: height,
        };
    } else if (activeHandle === "isBottomRight") {
        let width = x - oldLeft;
        let height = y - oldTop;
        let updatedX = oldLeft;
        let updatedY = oldTop;

        if (width >= 0 && width < 15) {
            width = 15;
            updatedX = oldLeft;
        }
        if (width < 0 && width > -15) {
            width = -15;
        }

        if (width < 0) {
            width = Math.abs(width);
            updatedX = oldLeft - width;
        }

        if (height >= 0 && height < 15) {
            height = 15;
            updatedY = oldTop;
        }
        if (height < 0 && height > -15) {
            height = -15;
        }

        if (height < 0) {
            height = Math.abs(height);
            updatedY = oldTop - height;
        }

        return {
            ...element,
            x: updatedX,
            y: updatedY,
            width: width,
            height: height,
        };
    } else if (activeHandle === "isTopRight") {
        let width = x - oldLeft;
        let height = oldBottom - y;
        let updatedX = oldLeft;
        let updatedY = y;
        if (width >= 0 && width < 15) {
            width = 15;
            updatedX = oldLeft;
        }

        // Width: crossed left side but too small
        if (width < 0 && width > -15) {
            width = -15;
        }

        // Width: flipped to left side
        if (width < 0) {
            width = Math.abs(width);
            updatedX = oldLeft - width;
        }

        // Height: normal top side
        if (height >= 0 && height < 15) {
            height = 15;
            updatedY = oldBottom - height;
        }

        // Height: crossed bottom side but too small
        if (height < 0 && height > -15) {
            height = -15;
        }

        // Height: flipped to bottom side
        if (height < 0) {
            height = Math.abs(height);
            updatedY = oldBottom;
        }
        return {
            ...element,
            x: updatedX,
            y: updatedY,
            width: width,
            height: height,
        };
    } else if (activeHandle === "isBottomLeft") {
        let width = oldRight - x;
        let height = y - oldTop;
        let updatedX = x;
        let updatedY = oldTop;
        if (width >= 0 && width < 15) {
            width = 15;
            updatedX = oldRight - width;
        }

        // Width: crossed right side but too small
        if (width < 0 && width > -15) {
            width = -15;
        }

        // Width: flipped to right side
        if (width < 0) {
            width = Math.abs(width);
            updatedX = oldRight;
        }

        // Height: normal bottom side
        if (height >= 0 && height < 15) {
            height = 15;
            updatedY = oldTop;
        }

        // Height: crossed top side but too small
        if (height < 0 && height > -15) {
            height = -15;
        }

        // Height: flipped to top side
        if (height < 0) {
            height = Math.abs(height);
            updatedY = oldTop - height;
        }

        return {
            ...element,
            x: updatedX,
            y: updatedY,
            width: width,
            height: height,
        };
    } else {
        return element;
    }
};

//******************************Resize Circle******************************\\

export const resizeCircle = (
    activeHandle,
    element,
    oldRight,
    oldBottom,
    oldLeft,
    oldTop,
    x,
    y,
) => {
    if (activeHandle === "isTopLeft") {
        let width = oldRight - x;
        let height = oldBottom - y;

        let updatedRadiusX = width / 2;
        let updatedRadiusY = height / 2;
        let centerX = x + updatedRadiusX;
        let centerY = y + updatedRadiusY;

        if (width >= 0 && width < 15) {
            width = 15;
            updatedRadiusX = width / 2;
            centerX = oldRight - width + updatedRadiusX;
        }

        if (width < 0 && width > -15) {
            width = -15;
        }

        if (width < 0) {
            width = Math.abs(width);
            updatedRadiusX = width / 2;
            centerX = oldRight + updatedRadiusX;
        }

        if (height >= 0 && height < 15) {
            height = 15;
            updatedRadiusY = height / 2;
            centerY = oldBottom - height + updatedRadiusY;
        }

        if (height < 0 && height > -15) {
            height = -15;
        }

        if (height < 0) {
            height = Math.abs(height);
            updatedRadiusY = height / 2;
            centerY = oldBottom + updatedRadiusY;
        }

        return {
            ...element,
            x: centerX,
            y: centerY,
            radiusX: updatedRadiusX,
            radiusY: updatedRadiusY,
        };
    } else if (activeHandle === "isBottomRight") {
        let height = y - oldTop;
        let width = x - oldLeft;
        let updatedRadiusX = width / 2;
        let updatedRadiusY = height / 2;
        let centerX = oldLeft + updatedRadiusX;
        let centerY = oldTop + updatedRadiusY;

        if (width >= 0 && width < 15) {
            width = 15;
            updatedRadiusX = width / 2;
            centerX = oldLeft + updatedRadiusX;
        }
        if (width < 0 && width > -15) {
            width = -15;
        }

        if (width < 0) {
            width = Math.abs(width);
            updatedRadiusX = width / 2;
            centerX = oldLeft - width + updatedRadiusX;
        }

        if (height >= 0 && height < 15) {
            height = 15;
            updatedRadiusY = height / 2;
            centerY = oldTop + updatedRadiusY;
        }
        if (height < 0 && height > -15) {
            height = -15;
        }

        if (height < 0) {
            height = Math.abs(height);
            updatedRadiusY = height / 2;
            centerY = oldTop - height + updatedRadiusY;
        }
        return {
            ...element,
            x: centerX,
            y: centerY,
            radiusX: updatedRadiusX,
            radiusY: updatedRadiusY,
        };
    } else if (activeHandle === "isTopRight") {
        let width = x - oldLeft;
        let height = oldBottom - y;
        let updatedRadiusX = width / 2;
        let updatedRadiusY = height / 2;
        let centerX = oldLeft + updatedRadiusX;
        let centerY = y + updatedRadiusY;

        if (width >= 0 && width < 15) {
            width = 15;
            updatedRadiusX = width / 2;
            centerX = oldLeft + updatedRadiusX;
        }

        if (width < 0 && width > -15) {
            width = -15;
        }
        if (width < 0) {
            width = Math.abs(width);
            updatedRadiusX = width / 2;
            centerX = oldLeft - width + updatedRadiusX;
        }

        // Height: normal top side
        if (height >= 0 && height < 15) {
            height = 15;
            updatedRadiusY = height / 2;
            centerY = oldBottom - height + updatedRadiusY;
        }

        // Height: crossed bottom side but too small
        if (height < 0 && height > -15) {
            height = -15;
        }

        // Height: flipped to bottom side
        if (height < 0) {
            height = Math.abs(height);
            updatedRadiusY = height / 2;
            centerY = oldBottom + updatedRadiusY;
        }

        return {
            ...element,
            x: centerX,
            y: centerY,
            radiusX: updatedRadiusX,
            radiusY: updatedRadiusY,
        };
    } else if (activeHandle === "isBottomLeft") {
        let height = y - oldTop;
        let width = oldRight - x;
        let updatedRadiusX = width / 2;
        let updatedRadiusY = height / 2;
        let centerX = x + updatedRadiusX;
        let centerY = oldTop + updatedRadiusY;

        if (width >= 0 && width < 15) {
            width = 15;
            updatedRadiusX = width / 2;
            centerX = oldRight - width + updatedRadiusX;
        }

        // Width: crossed right side but too small
        if (width < 0 && width > -15) {
            width = -15;
        }

        // Width: flipped to right side
        if (width < 0) {
            width = Math.abs(width);
            updatedRadiusX = width / 2;
            centerX = oldRight + updatedRadiusX;
        }

        // Height: normal bottom side
        if (height >= 0 && height < 15) {
            height = 15;
            updatedRadiusY = height / 2;
            centerY = oldTop + updatedRadiusY;
        }

        // Height: crossed top side but too small
        if (height < 0 && height > -15) {
            height = -15;
        }

        // Height: flipped to top side
        if (height < 0) {
            height = Math.abs(height);
            updatedRadiusY = height / 2;
            centerY = oldTop - height + updatedRadiusY;
        }
        return {
            ...element,
            x: centerX,
            y: centerY,
            radiusX: updatedRadiusX,
            radiusY: updatedRadiusY,
        };
    } else {
        return element;
    }
};


//******************************Resize Triangle******************************\\

export const resizeTriangle = (
    activeHandle,
    element,
    oldRight,
    oldBottom,
    oldLeft,
    oldTop,
    x,
    y,) => {

    if (activeHandle === "isTopLeft") {
      let leftX = x;
      let topX = (leftX + oldRight) / 2;
      let topY = y;
      let rightX = oldRight;
      let bottomY = oldBottom;  // leftY and right Y

      let width = oldRight - leftX; // hit box width
      if (width >= 0 && width < 15) {
        leftX = oldRight - 15;
        topX = (leftX + rightX) / 2;
      }

      if (width < 0 && width > -15) {
        width = -15;
      }

      if (width < 0) {
        leftX = oldRight;
        rightX = x;
        topX = (leftX + rightX) / 2;
      }

      let height = oldBottom - y;   // hit box height also triangle height
      if (height >= 0 && height < 15) {
        topY = oldBottom - 15;
      }

      if (height < 0 && height > -15) {
        height = -15;
      }

      if (height < 0) {
        topY = oldBottom;
        bottomY = y;
      }
      return {
        ...element,
        points: element.points.map((_, i) => {
          if (i === 0) {
            return {
              x: topX,
              y: topY

            }
          } else if (i === 1) {
            return {
              x: leftX,
              y: bottomY
            }
          } else {
            return {

              x: rightX,
              y: bottomY
            }
          }
        })
      };
    } else if (activeHandle === "isBottomRight") {

      let rightX = x;
      let topX = (oldLeft + rightX) / 2;
      let bottomY = y;
      let topY = oldTop;

      let leftX = oldLeft;
      let width = rightX - leftX; // hit box width
      if (width >= 0 && width < 15) {
        rightX = leftX + 15;
        topX = (leftX + rightX) / 2;
      }

      if (width < 0 && width > -15) {
        width = -15;
      }

      if (width < 0) {
        rightX = oldLeft;
        leftX = x;
        topX = (leftX + rightX) / 2;
      }

      let height = y - oldTop;   // hit box height also triangle height
      if (height >= 0 && height < 15) {
        bottomY = oldTop + 15;
      }

      if (height < 0 && height > -15) {
        height = -15;
      }

      if (height < 0) {
        topY = y;
        bottomY = oldTop;
      }
      return {
        ...element,
        points: element.points.map((_, i) => {
          if (i === 0) {
            return {
              x: topX,
              y: topY
            }
          } else if (i === 1) {
            return {
              x: leftX,
              y: bottomY,

            }
          } else {
            return {
              x: rightX,
              y: bottomY
            }
          }
        })
      };
    } else if (activeHandle === "isTopRight") {

      let rightX = x;
      let topX = (oldLeft + rightX) / 2;
      let topY = y;
      let bottomY = oldBottom;

      let leftX = oldLeft;
      let width = rightX - leftX; // hit box width
      if (width >= 0 && width < 15) {
        rightX = leftX + 15;
        topX = (leftX + rightX) / 2;
      }

      if (width < 0 && width > -15) {
        width = -15;
      }

      if (width < 0) {
        rightX = oldLeft;
        leftX = x;
        topX = (leftX + rightX) / 2;
      }

      let height = oldBottom - y;   // hit box height also triangle height
      if (height >= 0 && height < 15) {
        topY = bottomY - 15;
      }

      if (height < 0 && height > -15) {
        height = -15;
      }

      if (height < 0) {
        topY = bottomY;
        bottomY = y;
      }

      return {
        ...element,
        points: element.points.map((_, i) => {
          if (i === 0) {
            return {
              y: topY,
              x: topX
            }
          } else if (i === 1) {
            return {
              x: leftX,
              y: bottomY
            }
          } else {
            return {
              x: rightX,
              y: bottomY
            }
          }
        })
      }
    } else if (activeHandle === "isBottomLeft") {
      let leftX = x;
      let topX = (leftX + oldRight) / 2;
      let bottomY = y;
      let topY = oldTop;

      let rightX = oldRight;
      let width = rightX - leftX; // hit box width
      if (width >= 0 && width < 15) {
        leftX = rightX - 15;
        topX = (leftX + rightX) / 2;
      }

      if (width < 0 && width > -15) {
        width = -15;
      }

      if (width < 0) {
        leftX = rightX;
        rightX = x;
        topX = (leftX + rightX) / 2;
      }

      let height = y - oldTop;   // hit box height also triangle height
      if (height >= 0 && height < 15) {
        bottomY = oldTop + 15;
      }

      if (height < 0 && height > -15) {
        height = -15;
      }

      if (height < 0) {
        topY = y;
        bottomY = oldTop;
      }

      return {
        ...element,
        points: element.points.map((_, i) => {
          if (i === 0) {
            return {
              x: topX,
              y: topY,
            }
          } else if (i === 1) {
            return {
              x: leftX,
              y: bottomY
            }
          } else {
            return {
              x: rightX,
              y: bottomY
            }
          }
        })
      }
    } else {
      return element;
    }
  }