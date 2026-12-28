import React, { useEffect, useState } from "react";
import "./Room.css";
import Canvas from "../../components/Canvas/Canvas";
import { useNavigate, useParams } from "react-router-dom";
import RoomPanel from "../../components/RoomPanel/RoomPanel";
import ToolBar from "../../components/ToolBar/ToolBar";
import { database } from "../../firebase";
import {
  set,
  ref,
  runTransaction,
  onDisconnect,
  remove,
  get,
} from "firebase/database";
import { onValue } from "firebase/database";
import toast from "react-hot-toast";
import { getElementBounds } from "../../utils/canvas/shapeHelpers"
const Room = ({ }) => {
  const [canvasData, setCanvasData] = useState([
    [
      {
        id: "placeholder",
        type: "placeholder",
      },
    ],
  ]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentCanvas, setCurrentCanvas] = useState(canvasData[currentIndex]);
  const [loading, setLoading] = useState(true);
  const [live, setLive] = useState(null);
  const [liveCursor, setLiveCursor] = useState(null);
  const [liveCursorsData, setLiveCursorsData] = useState({});
  const [livePreviewData, setLivePreviewData] = useState({});
  const [allowedInRoom, setAllowedInRoom] = useState(false);
  const [activeUsers, setActiveUsers] = useState(0);
  const [checkingRoom, setCheckingRoom] = useState(true);
  const [activeTool, setActiveTool] = useState("select");
  const { roomId } = useParams();

  const MAX_USERS = 5;
  const MAX_HISTORY = 20;
  const navigate = useNavigate();
  let userId = sessionStorage.getItem("userId");

  if (!userId) {
    userId = crypto.randomUUID();
    sessionStorage.setItem("userId", userId);
  }

  //====================firebase data read/write===============\\

  useEffect(() => {
    if (!allowedInRoom || !roomId) {
      setLivePreviewData({});
      return;
    }
    const roomRef = ref(database, `rooms/${roomId}/livePreview/`);
    const currentUserPreviewRef = ref(
      database,
      `rooms/${roomId}/livePreview/${userId}`,
    );
    onDisconnect(currentUserPreviewRef).remove();
    const unsubscribe = onValue(roomRef, (snapShot) => {
      const data = snapShot.val();

      if (!data) {
        setLivePreviewData({});
        return;
      }
      setLivePreviewData(data);
    });

    return () => {
      unsubscribe();
      remove(currentUserPreviewRef);
      setLivePreviewData({});
    };
  }, [allowedInRoom, roomId, userId]);

  useEffect(() => {
    if (!allowedInRoom) return;
    const userRef = ref(database, `rooms/${roomId}/users/`);
    const unsubscribe = onValue(userRef, (snapShot) => {
      const data = snapShot.val();
      if (!data) {
        setActiveUsers(0);
        return;
      }

      setActiveUsers(Object.keys(data).length);
    });

    return () => unsubscribe();
  }, [allowedInRoom, roomId]);

  useEffect(() => {
    if (!roomId || !userId) return;
    const roomRef = ref(database, `rooms/${roomId}/createdAt`);

    const userRef = ref(database, `rooms/${roomId}/users/`);
    const currentUserRef = ref(database, `rooms/${roomId}/users/${userId}`);
    let joinedRoom = false;

    const joinRoom = async () => {
      try {
        const snapShot = await get(roomRef);

        if (!snapShot.exists()) {
          toast.error("Invalid Room ID", { duration: 3000 });
          setCheckingRoom(false);
          setAllowedInRoom(false);
          navigate("/");
          return;
        }
        const result = await runTransaction(userRef, (users) => {
          if (!users) {
            users = {};
          }

          if (users[userId]) {
            return users;
          }
          const totalUsers = Object.keys(users).length;

          if (totalUsers >= MAX_USERS) return;

          users[userId] = { joinedAt: Date.now() };
          return users;
        });

        if (!result.committed) {
          toast.error("Room is full", { duration: 3000 });
          setCheckingRoom(false);
          setAllowedInRoom(false);
          navigate("/");
          return;
        }

        joinedRoom = true;
        setCheckingRoom(false);
        setAllowedInRoom(true);

        onDisconnect(currentUserRef).remove();
      } catch (error) {
        console.error("join room failed:", error.code, error.message, error);
        toast.error("Could not join room", { duration: 3000 });
        setCheckingRoom(false);
        setAllowedInRoom(false);
        navigate("/");
      }
    };

    joinRoom();

    return () => {
      if (joinedRoom) {
        remove(currentUserRef);
      }
    };
  }, [roomId, userId, navigate]);

  useEffect(() => {
    if (!liveCursor || !allowedInRoom) return;
    set(ref(database, `rooms/${roomId}/liveCursor/${userId}`), liveCursor);
  }, [allowedInRoom, liveCursor, roomId, userId]);

  useEffect(() => {
    if (!allowedInRoom) return;
    const roomRef = ref(database, `rooms/${roomId}/liveCursor/`);
    const currentUserRef = ref(
      database,
      `rooms/${roomId}/liveCursor/${userId}`,
    );
    const unsubscribe = onValue(roomRef, (snapshot) => {
      const data = snapshot.val();

      if (!data) {
        setLiveCursorsData({});
        return;
      }

      setLiveCursorsData(data);
    });
    onDisconnect(currentUserRef).remove();
    return () => {
      unsubscribe();
      remove(currentUserRef);
    };
  }, [allowedInRoom, roomId, userId]);

  useEffect(() => {
    if (loading || !allowedInRoom) return;
    set(ref(database, `rooms/${roomId}/canvasData`), {
      canvasData,
      currentIndex,
    });
  }, [allowedInRoom, canvasData, currentIndex, loading, roomId]);

  useEffect(() => {
    if (!live || !allowedInRoom) return;
    set(ref(database, `rooms/${roomId}/live/${userId}`), live);
  }, [allowedInRoom, live, roomId, userId]);

  useEffect(() => {
    if (!allowedInRoom) return;
    const roomRef = ref(database, `rooms/${roomId}/live`);

    const unsubscribe = onValue(roomRef, (snapshot) => {
      const liveData = snapshot.val();

      if (!liveData) return;

      setCurrentCanvas((prev) => {
        return prev.map((element) => {
          let updatedElement = element;

          Object.entries(liveData).forEach(([id, live]) => {
            if (element.id === live.shapeId) {
              if (live.type === "MOVE") {

                if (element.type === "triangle") {
                  const bounds = getElementBounds(null, element);

                  const deltaX = live.x - bounds.x;
                  const deltaY = live.y - bounds.y;
                  updatedElement = {
                    ...element,
                    points: element.points.map((point) => ({ x: point.x + deltaX, y: point.y + deltaY }))
                  }
                } else {
                  updatedElement = {
                    ...element,
                    x: live.x,
                    y: live.y,
                  };
                }

              } else if (live.type === "RESIZE") {
                if (element.type === "rect") {
                  updatedElement = {
                    ...element,
                    x: live.x,
                    y: live.y,
                    width: live.width,
                    height: live.height,
                  };
                } else if (element.type === "triangle") {
                  updatedElement = {
                    ...element,
                    points: [
                      { x: live.points[0].x, y: live.points[0].y },
                      { x: live.points[1].x, y: live.points[1].y },
                      { x: live.points[2].x, y: live.points[2].y }
                    ]
                  };
                } else if (element.type === "circle") {
                  updatedElement = {
                    ...element,
                    x: live.x,
                    y: live.y,
                    radiusX: live.radiusX,
                    radiusY: live.radiusY,
                  };
                } else if (element.type === "text") {
                  updatedElement = {
                    ...element,
                    x: live.x,
                    y: live.y,
                    width: live.width,
                    height: live.height,
                    fontSize: live.fontSize,
                  };
                }
              }
            }
          });

          return updatedElement;
        });
      });
    });

    return () => unsubscribe();
  }, [allowedInRoom, roomId, userId]);

  useEffect(() => {
    if (!allowedInRoom) return;
    const roomRef = ref(database, `rooms/${roomId}/canvasData`);
    const unsubscribe = onValue(roomRef, (snapshot) => {
      const data = snapshot.val();

      if (!data) {
        setLoading(false);
        return;
      }
      setCanvasData(data.canvasData || [[]]);
      setCurrentIndex(data.currentIndex || 0);
      setCurrentCanvas(data.canvasData?.[data.currentIndex] || []);
      setLoading(false);
    });
    return () => unsubscribe();
  }, [allowedInRoom, roomId]);

  const getTextBoxSize = (ctx, text, fontSize) => {
    const lines = text.split("\n");
    const lineHeight = fontSize + 5;

    ctx.font = `${fontSize}px sans-serif`;

    const width = Math.max(
      ...lines.map((line) => ctx.measureText(line || " ").width),
    );

    const height = lines.length * lineHeight;

    return {
      width,
      height,
    };
  };

  const addText = (canvas, ctx, x, y, value) => {
    const fontSize = 30;
    const size = getTextBoxSize(ctx, value, fontSize);
    const data = {
      id: crypto.randomUUID(),
      type: "text",
      x: x,
      y: y,
      text: value,
      width: size.width,
      height: size.height,
      fontSize: fontSize,
    };

    const newCanvasData = [
      ...canvasData.slice(0, currentIndex + 1),
      [...canvasData[currentIndex], data],
    ];

    if (newCanvasData.length > MAX_HISTORY) {
      newCanvasData.shift();
    }
    setCanvasData(newCanvasData);
    setCurrentIndex(newCanvasData.length - 1);
    setCurrentCanvas(newCanvasData[newCanvasData.length - 1]);
    return data.id;
  };

  const addRectangle = (x, y) => {
    const data = {
      id: crypto.randomUUID(),
      type: "rect",
      x: x,
      y: y,
      width: 120,
      height: 75,
    };

    const newCanvasData = [
      ...canvasData.slice(0, currentIndex + 1),
      [...canvasData[currentIndex], data],
    ];

    if (newCanvasData.length > MAX_HISTORY) {
      newCanvasData.shift();
    }
    setCanvasData(newCanvasData);
    setCurrentIndex(newCanvasData.length - 1);
    setCurrentCanvas(newCanvasData[newCanvasData.length - 1]);
    return data.id;
  };


  //=================================ADD-TRIANGLE====================================

  const addTriangle = (x, y) => {
    const data = {
      id: crypto.randomUUID(),
      type: "triangle",
      points: [
        { x: x + 45, y },
        { x: x, y: y + 75 },
        { x: x + 90, y: y + 75 }
      ]
    };

    const newCanvasData = [
      ...canvasData.slice(0, currentIndex + 1),
      [...canvasData[currentIndex], data],
    ];
    setCanvasData(newCanvasData);
    setCurrentIndex(newCanvasData.length - 1);
    setCurrentCanvas(newCanvasData[newCanvasData.length - 1]);

    return data.id;
  };

  //=================================ADD-CIRCLE====================================

  const addCircle = (x, y) => {
    const data = {
      id: crypto.randomUUID(),
      type: "circle",
      x: x + 45,
      y: y + 45,
      radiusX: 45,
      radiusY: 45,
    };

    const newCanvasData = [
      ...canvasData.slice(0, currentIndex + 1),
      [...canvasData[currentIndex], data],
    ];
    setCanvasData(newCanvasData);
    setCurrentIndex(newCanvasData.length - 1);
    setCurrentCanvas(newCanvasData[newCanvasData.length - 1]);

    return data.id;
  };

  const sendLivePreview = async (data) => {
    if (!roomId || !userId || !data) return;

    try {
      await set(ref(database, `rooms/${roomId}/livePreview/${userId}`), data);
    } catch (error) {
      console.log("something went wrong", error);
    }
  };

  const clearLivePreview = async () => {
    if (!roomId || !userId) return;

    try {
      await remove(ref(database, `rooms/${roomId}/livePreview/${userId}`));
    } catch (error) {
      console.log("something went wrong", error);
    }
  };

  if (checkingRoom) {
    return <div className="checking-room">Loading...</div>;
  }
  return (
    <div>
      {allowedInRoom && (
        <>
          <h1 className="roomId-title">Room:{roomId}</h1>
          <RoomPanel activeUsers={activeUsers} />
          <ToolBar activeTool={activeTool} setActiveTool={setActiveTool} />
          <Canvas
            addTriangle={addTriangle}
            addCircle={addCircle}
            addRectangle={addRectangle}
            addText={addText}
            canvasData={canvasData}
            setCanvasData={setCanvasData}
            currentIndex={currentIndex}
            setCurrentIndex={setCurrentIndex}
            currentCanvas={currentCanvas}
            setCurrentCanvas={setCurrentCanvas}
            live={live}
            setLive={setLive}
            userId={userId}
            liveCursor={liveCursor}
            setLiveCursor={setLiveCursor}
            liveCursorsData={liveCursorsData}
            livePreviewData={livePreviewData}
            activeTool={activeTool}
            setActiveTool={setActiveTool}
            clearLivePreview={clearLivePreview}
            sendLivePreview={sendLivePreview}
          />
        </>
      )}
    </div>
  );
};

export default Room;
