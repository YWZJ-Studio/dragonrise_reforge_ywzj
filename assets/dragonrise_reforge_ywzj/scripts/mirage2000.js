function updateBones(context) {
    const pitch = context.getPitchInput()
    const roll = context.getRollInput()
    const yaw = context.getYawInput()
    const run = Math.max(0, Math.min(1, context.getEngineSpeed() / 60))
    const pose = createPoseBuilder()
    pose.setRotation("elevon_left", -14 * pitch + 14 * roll, 0, 0)
    pose.setRotation("elevon_right", -14 * pitch - 14 * roll, 0, 0)
    pose.setRotation("rudder", 0, -14 * yaw, 0)
    pose.setRotation("ctrl", -8 * pitch, 0, -8 * roll)
    // Sample the authored three-second nozzle extension against engine spool.
    pose.setTranslation("bone12", 0, 0, 1.4 * Math.min(1, run * 3 / 1.25))
    pose.setBoneWithScale("bone2", 0, 0, 0, 0, 0, 0, 1, 1, 1 + 16.6 * run)
    return pose
}
