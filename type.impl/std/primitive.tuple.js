(function() {
    var type_impls = Object.fromEntries([["detcore",[]],["detcore_model",[]],["hermit",[]],["hermit_manifest_plan",[]],["test_harness",[]]]);
    if (window.register_type_impls) {
        window.register_type_impls(type_impls);
    } else {
        window.pending_type_impls = type_impls;
    }
})()
//{"start":55,"fragment_lengths":[14,21,14,28,20]}