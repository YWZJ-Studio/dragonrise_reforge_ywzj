function updateBones(context) {
    const pitchInput = context.getPitchInput()
    const yawInput = context.getYawInput()
    const rollInput = context.getRollInput()
    const builder = createPoseBuilder()
    builder.setRotation("group5", -pitchInput * 14, 0, 0)
    builder.setRotation("group6", -pitchInput * 14, 0, 0)
    builder.setRotation("elevon_left", rollInput * 16, 0, 0)
    builder.setRotation("elevon_right", -rollInput * 16, 0, 0)
    builder.setRotation("rudder", 0, -yawInput * 14, 0)
    builder.setRotation("ctrl", -8 * pitchInput, 0, -8 * rollInput)
    const airToAir = String(context.getWeaponName("sighting_system", 2)) === "MICA"
    context.setBoneVisible("hanger_aasm", !airToAir)
    return builder
}
