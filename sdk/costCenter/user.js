const SubResource = require('starkcore').SubResource;

class User extends SubResource {
    /**
     *
     * costcenter.User object
     *
     * @description The costcenter.User object grants a member, project or other entity access to a CostCenter.
     *
     * Parameters (required):
     * @param id [string]: unique id of the entity receiving access. ex: '5656565656565656'
     * @param type [string]: entity type. Options: 'member', 'project', 'organization', 'box' or 'system'
     * @param permissions [list of strings]: permissions granted to the entity. Options: 'view' (see the cost center and its requests), 'request' (create payment requests) and 'schedule' (schedule approved requests in the Web Banking). ex: ['view', 'request']
     *
     * Attributes (return-only):
     * @param name [string]: entity name. ex: 'Tony Stark'
     * @param email [string]: entity email. ex: 'tony@starkbank.com'
     * @param pictureUrl [string]: entity profile picture URL
     * @param status [string]: entity status. ex: 'active'
     *
     */
    constructor({id, type, permissions, name = null, email = null, pictureUrl = null, status = null}) {
        super();
        this.id = id;
        this.type = type;
        this.permissions = permissions;
        this.name = name;
        this.email = email;
        this.pictureUrl = pictureUrl;
        this.status = status;
    }
}

exports.User = User;
exports.resource = {'class': exports.User, 'name': 'User'};
