gdjs._49444_47749Code = {};
gdjs._49444_47749Code.localVariables = [];
gdjs._49444_47749Code.idToCallbackMap = new Map();
gdjs._49444_47749Code.GDNewTextObjects1= [];
gdjs._49444_47749Code.GDNewTextObjects2= [];
gdjs._49444_47749Code.GDNewSpriteObjects1= [];
gdjs._49444_47749Code.GDNewSpriteObjects2= [];


gdjs._49444_47749Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "책표지", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyReleased(runtimeScene, "Right");
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "1. 터렐", false);
}
}

}


};

gdjs._49444_47749Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs._49444_47749Code.GDNewTextObjects1.length = 0;
gdjs._49444_47749Code.GDNewTextObjects2.length = 0;
gdjs._49444_47749Code.GDNewSpriteObjects1.length = 0;
gdjs._49444_47749Code.GDNewSpriteObjects2.length = 0;

gdjs._49444_47749Code.eventsList0(runtimeScene);
gdjs._49444_47749Code.GDNewTextObjects1.length = 0;
gdjs._49444_47749Code.GDNewTextObjects2.length = 0;
gdjs._49444_47749Code.GDNewSpriteObjects1.length = 0;
gdjs._49444_47749Code.GDNewSpriteObjects2.length = 0;


return;

}

gdjs['_49444_47749Code'] = gdjs._49444_47749Code;
