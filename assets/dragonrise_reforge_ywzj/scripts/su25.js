function updateBones(context) {
    const pitch = context.getPitchInput()
    const roll = context.getRollInput()
    const yaw = context.getYawInput()
    const pose = createPoseBuilder()
    pose.setRotation("elevator_left", -14 * pitch, 0, 0)
    pose.setRotation("elevator_right", -14 * pitch, 0, 0)
    pose.setRotation("aileron_left", 16 * roll, 0, 0)
    pose.setRotation("aileron_right", -16 * roll, 0, 0)
    pose.setRotation("rudder", 0, -14 * yaw, 0)
    pose.setRotation("ctrl", -8 * pitch, 0, -8 * roll)
    return pose
}
